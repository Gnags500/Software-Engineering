package factory_package;

public class PackageFactory {
    public static String createPackage(int packageChoice) {
        switch (packageChoice) {
            case 1:
                return "basic";
            case 2:
                return "standard";
            case 3:
                return "advanced";
            case 4:
                return "premium";
            default:
                throw new IllegalArgumentException("Invalid package choice.");
        }
    }
}
