package internet_package;

public class wifi implements Internet{
    String internet_system;
    public wifi(){
        internet_system= "wifi";
    }
    @Override
    public String get_internet(){
        return internet_system;
    }
}
