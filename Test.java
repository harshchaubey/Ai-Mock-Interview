import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
public class Test {
    public static void main(String[] args) {
        for (var c : DaoAuthenticationProvider.class.getConstructors()) {
            System.out.println(c);
        }
    }
}
