package factory_package;
import storage_package.*;

public class StorageFactory {
    public static Storage createStorage(String type) {
        switch(type.toLowerCase()) {
            case "sd_card":
                return new sd_card();
            case "internal_storage":
                return new internal_storage();
            default:
                throw new IllegalArgumentException("Invalid storage type.");
        }
    }
}
