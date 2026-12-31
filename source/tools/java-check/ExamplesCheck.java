// Compiles and runs the Java shown on slides 4, 5, 10 and 11. Usage: java ExamplesCheck.java
import java.io.IOException;
import java.lang.reflect.Proxy;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.security.*;
import java.sql.*;
import java.util.Arrays;
import javax.crypto.*;
import javax.crypto.spec.GCMParameterSpec;

public class ExamplesCheck {
  // Slide 4
  static class Account { long balance; Account(long b) { balance = b; } }
  static void transfer(Account from, Account to, long amount) {
    from.balance -= amount;
    to.balance   += amount;
  }
  // Slide 5 (ROOT points at a temporary folder here, /srv/app/reports on the slide)
  static Path ROOT;
  static byte[] downloadA(String name) throws IOException {
    if (name == null || name.isBlank())
      throw new IllegalArgumentException("Name required");
    Path file = ROOT.resolve(name);
    if (!file.startsWith(ROOT))
      throw new SecurityException("Not allowed");
    return Files.readAllBytes(file);
  }
  static byte[] downloadB(String name) throws IOException {
    Path file = ROOT.resolve(name).normalize();
    if (!file.startsWith(ROOT))
      throw new SecurityException("Not allowed");
    return Files.readAllBytes(file);
  }
  // Slide 10 (request.getParameter replaced by a parameter)
  interface Request { String getParameter(String n); }
  static ResultSet unsafe(Connection connection, Request request) throws SQLException {
    String query = "SELECT account_balance FROM user_data WHERE user_name = '"
        + request.getParameter("customerName") + "'";
    Statement statement = connection.createStatement();
    ResultSet results = statement.executeQuery(query);
    return results;
  }
  static ResultSet safe(Connection connection, Request request) throws SQLException {
    String customerName = request.getParameter("customerName");
    String query = "SELECT account_balance FROM user_data WHERE user_name = ?";
    PreparedStatement statement = connection.prepareStatement(query);
    statement.setString(1, customerName);
    ResultSet results = statement.executeQuery();
    return results;
  }
  // Slide 11: fix
  public static byte[] encryptMessage(String message, SecretKey secretKey)
      throws GeneralSecurityException {
    byte[] iv = new byte[12];
    new SecureRandom().nextBytes(iv);
    Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
    cipher.init(Cipher.ENCRYPT_MODE, secretKey, new GCMParameterSpec(128, iv));
    byte[] ciphertext = cipher.doFinal(message.getBytes(StandardCharsets.UTF_8));
    return ByteBuffer.allocate(iv.length + ciphertext.length)
        .put(iv).put(ciphertext).array();
  }
  static int bad = 0;
  static void check(String what, boolean ok) { System.out.println((ok ? "ok   " : "FAIL ") + what); if (!ok) bad++; }

  public static void main(String[] x) throws Exception {
    Account a = new Account(100), b = new Account(100);
    transfer(a, b, 50); check("4: +50 moves money a->b", a.balance == 50 && b.balance == 150);
    a = new Account(100); b = new Account(100);
    transfer(a, b, -50); check("4: -50 moves money b->a", a.balance == 150 && b.balance == 50);

    Path app = Files.createTempDirectory("app").toRealPath();
    ROOT = Files.createDirectories(app.resolve("reports")); Files.createDirectories(app.resolve("config"));
    Files.writeString(ROOT.resolve("july.pdf"), "report"); Files.writeString(app.resolve("config/db.properties"), "secret");
    check("5: A returns july.pdf", new String(downloadA("july.pdf")).equals("report"));
    check("5: B returns july.pdf", new String(downloadB("july.pdf")).equals("report"));
    check("5: A leaks ../config/db.properties", new String(downloadA("../config/db.properties")).equals("secret"));
    boolean refused = false; try { downloadB("../config/db.properties"); } catch (SecurityException e) { refused = true; }
    check("5: B refuses ../config/db.properties", refused);

    String[] sent = new String[2]; String evil = "tom' or '1'='1";
    ClassLoader l = ExamplesCheck.class.getClassLoader();
    Statement st = (Statement) Proxy.newProxyInstance(l, new Class[]{Statement.class}, (p, m, v) -> { if (m.getName().equals("executeQuery")) sent[0] = (String) v[0]; return null; });
    PreparedStatement ps = (PreparedStatement) Proxy.newProxyInstance(l, new Class[]{PreparedStatement.class}, (p, m, v) -> { if (m.getName().equals("setString")) sent[1] = (String) v[1]; return null; });
    Connection c = (Connection) Proxy.newProxyInstance(l, new Class[]{Connection.class}, (p, m, v) -> { if (m.getName().equals("prepareStatement")) { sent[0] = (String) v[0]; return ps; } return st; });
    unsafe(c, n -> evil); check("10: assembled query as on slide", sent[0].equals("SELECT account_balance FROM user_data WHERE user_name = 'tom' or '1'='1'"));
    safe(c, n -> evil); check("10: safe query keeps ? and sends the value separately", sent[0].endsWith("user_name = ?") && sent[1].equals(evil));

    KeyGenerator g = KeyGenerator.getInstance("AES"); g.init(256); SecretKey k = g.generateKey();
    Cipher cipher = Cipher.getInstance("AES"); cipher.init(Cipher.ENCRYPT_MODE, k);
    byte[] e = cipher.doFinal("AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA".getBytes());
    byte[][] bl = new byte[4][]; for (int i = 0; i < 4; i++) bl[i] = Arrays.copyOfRange(e, i * 16, i * 16 + 16);
    check("11: Cipher \"AES\" gives x y x x for A B A A (ECB)", Arrays.equals(bl[0], bl[2]) && Arrays.equals(bl[0], bl[3]) && !Arrays.equals(bl[0], bl[1]));
    cipher.init(Cipher.DECRYPT_MODE, k); check("11: round trip passes", new String(cipher.doFinal(e)).startsWith("AAAAAAAAAAAAAAAAB"));
    byte[] m1 = encryptMessage("AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", k);
    for (int i = 0; i < 4; i++) bl[i] = Arrays.copyOfRange(m1, 12 + i * 16, 28 + i * 16);
    boolean distinct = true; for (int i = 0; i < 4; i++) for (int j = 0; j < i; j++) distinct &= !Arrays.equals(bl[i], bl[j]);
    check("11: GCM fix gives four different blocks", distinct);
    Cipher d = Cipher.getInstance("AES/GCM/NoPadding"); d.init(Cipher.DECRYPT_MODE, k, new GCMParameterSpec(128, m1, 0, 12));
    check("11: GCM fix round trip", new String(d.doFinal(m1, 12, m1.length - 12), StandardCharsets.UTF_8).endsWith("AAAA"));
    if (bad > 0) System.exit(1);
  }
}
