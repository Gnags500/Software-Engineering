import java.util.Scanner;
public class main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("1.Bengali");
        System.out.println("2.chinese");

        int customerChoice = scanner.nextInt();

        builder b;
        if(customerChoice==1){
            b=new bengali_build();
        }
        else{
            b= new bengali_build();
        }

        director dr=new director(b);
        System.out.println("the menu is "+dr.b.getMeal().get_details());

    }
}
