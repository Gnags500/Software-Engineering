package Microcontroller_package;



public class arduino_mega implements Microcontroller {
    String mc_type;
    //Controller controller;
    public arduino_mega(){
        mc_type="arduino_mega";
        //controller=new Manual();
    }
    @Override
    public String get_microcontroller(){
        return mc_type;
    }
   
}
