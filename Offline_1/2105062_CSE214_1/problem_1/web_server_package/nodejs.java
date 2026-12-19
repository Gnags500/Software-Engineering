package web_server_package;

public class nodejs implements web_server {
    String server_type;
    public nodejs(){
        server_type="nodejs";
    }
    @Override
    public String get_server(){
       // System.out.println("nodejs");
        return server_type;
    }
}
