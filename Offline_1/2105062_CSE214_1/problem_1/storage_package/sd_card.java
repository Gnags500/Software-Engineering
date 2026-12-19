package storage_package;

public class sd_card implements Storage{
    String st_type;
    public sd_card(){
        st_type="sd_card";
    }
    @Override
    public String get_storage() {
       
       return st_type;
    }
}
