package product_package;

import controller_package.*;
import display_package.*;
import storage_package.*;
import web_server_package.*;
import Microcontroller_package.*;
import identification_package.*;
import internet_package.*;

public class Product {
    private final Microcontroller microcontroller;
    private final Display display; 
    private final Identification identification;
    private final Internet internet;
    private final Storage storage;
    private final Controller controller;
    private final web_server framework;
    private final String payment;

    public Product(Microcontroller microcontroller, Display display, 
                   Identification identification, Internet internet, 
                   Storage storage, Controller controller, 
                   web_server framework) {
        this.microcontroller = microcontroller;
        this.display = display;
        this.identification = identification;
        this.internet = internet;
        this.storage = storage;
        this.controller = controller;
        this.framework = framework;
        this.payment="On spot";
    }


    public String product_details() {
       // System.out.println(framework.get_server());
        return "Product Details: \n" +
               "Microcontroller: " + microcontroller.get_microcontroller() + "\n" +
               "Display: " + display.get_display() + "\n" +
               "Identification: " + identification.get_Identification() + "\n" +
               "Internet: " + internet.get_internet() + "\n" +
               "Storage: " + storage.get_storage() + "\n" +
               "Controller: " + controller.getControllerName() + "\n" +
               "Payment: "+payment+"\n"+
               "Web Server Framework: " + framework.get_server();
    }
}
