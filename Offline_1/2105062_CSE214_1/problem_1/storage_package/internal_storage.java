package storage_package;

public class internal_storage implements Storage {
    String storage_type;
    public internal_storage(){
        storage_type="internal_storage";
    }
    @Override
    public String get_storage(){
        return storage_type;
    }
}
