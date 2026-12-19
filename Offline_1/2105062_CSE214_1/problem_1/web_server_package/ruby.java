package web_server_package;

public class ruby implements web_server {
    String server_type;
    public ruby(){
        server_type="ruby";
    }
    @Override
    public String get_server(){
        return server_type;
    }
}
