package Factory;

public class BankFactoryProducer {
    public static BankFactory getFactory(int customerType) {
        switch (customerType) {
            case 1:
                return new RegularBankFactory();
            case 2:
                return new PremiumBankFactory();
            case 3:
                return new VIPBankFactory();
            default:
                throw new IllegalArgumentException("Invalid customer type.");
        }
    }
}
