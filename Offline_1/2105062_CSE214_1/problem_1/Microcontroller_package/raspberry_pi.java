package Microcontroller_package;

//import controller_package.*;

public class raspberry_pi implements Microcontroller {
    String mc_type;
    //Controller controller;
    public raspberry_pi(){
        mc_type="raspberry_pi";
        //controller= new Touch();
    }
    @Override
    public String get_microcontroller(){
        return mc_type;
    }//
   // @Override
   // public Controller get_Controller(){
   //     return controller;
   // }
}
