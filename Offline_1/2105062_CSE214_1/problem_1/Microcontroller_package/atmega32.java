package Microcontroller_package;

// import controller_package.Controller;
// import controller_package.Manual;

public class atmega32 implements Microcontroller {
    String mc_type;
   // Controller controller;
    public atmega32(){
        mc_type="atmega32";
        //controller=new Manual();
    }
    @Override
    public String get_microcontroller(){
        return mc_type;
    }
    // @Override
    // public Controller get_Controller(){
    //     return controller;
    // }
}

