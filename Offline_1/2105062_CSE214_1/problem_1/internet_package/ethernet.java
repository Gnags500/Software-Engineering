package internet_package;

public class ethernet implements Internet{
    String internet_system;
    public ethernet(){
        internet_system= "ethernet";
    }
    @Override
    public String get_internet(){
        return internet_system;
    }
}
