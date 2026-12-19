package web_server_package;

public class django implements web_server {
    String server_type;
    public django(){
        server_type="django";
    }
    @Override
    public String get_server(){
        return server_type;
    }
}
