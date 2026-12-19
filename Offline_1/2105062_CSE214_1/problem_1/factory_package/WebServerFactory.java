package factory_package;
import web_server_package.*;

public class WebServerFactory {
    public static web_server createWebServer(String type) {
        switch(type.toLowerCase()) {
            case "django":
                return new django();
            case "nodejs":
                return new nodejs();
            case "ruby":
                return new ruby();
            default:
                throw new IllegalArgumentException("Invalid web server framework.");
        }
    }
}
