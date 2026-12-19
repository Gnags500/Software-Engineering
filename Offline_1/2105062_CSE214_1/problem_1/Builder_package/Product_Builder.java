package Builder_package;

import controller_package.*;
import display_package.*;
import identification_package.*;
import internet_package.*;
import Microcontroller_package.*;
import product_package.*;
import storage_package.*;
import web_server_package.*;

public class Product_Builder implements Builder {
    private Microcontroller microcontroller;
    private Display display; 
    private Identification identification;
    private Internet internet;
    private Storage storage;
    private Controller controller;
    private web_server framework;

    // Setter methods
    public void setMicrocontroller(Microcontroller microcontroller) {
        this.microcontroller = microcontroller;
    }

    public void setDisplay(Display display) {
        this.display = display;
    }

    public void setIdentification(Identification identification) {
        this.identification = identification;
    }

    public void setInternet(Internet internet) {
        this.internet = internet;
    }

    public void setStorage(Storage storage) {
        this.storage = storage;
    }

    public void setController(Controller controller) {
        this.controller = controller;
    }

    public void setFramework(web_server framework) {
        this.framework = framework;
    }

    public Product get_Product(){
        return new Product(microcontroller, display, identification, internet, storage, controller, framework);
    }
}
