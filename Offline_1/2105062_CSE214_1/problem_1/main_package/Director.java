package main_package;
import factory_package.*;
//import controller_package.*;
//import display_package.*;
//import identification_package.*;
//import internet_package.*;
//import Microcontroller_package.*;
//import product_package.*;
//import storage_package.*;
//import web_server_package.*;
import Builder_package.*;
public class Director {
    String framework;
    String internet;

    public void set_framework_internet(String framework, String internet) {
        this.framework = framework.toLowerCase();
        this.internet = internet.toLowerCase();
    }

    public void construct_Product(Builder builder, String choice) {
        if (choice.equalsIgnoreCase("basic")) {
            construct_Basic(builder);
        } else if (choice.equalsIgnoreCase("standard")) {
            construct_Standard(builder);
        } else if (choice.equalsIgnoreCase("advanced")) {
            construct_Advanced(builder);
        } else {
            construct_Premium(builder);
        }
    }

    public void construct_Basic(Builder builder) {
        builder.setMicrocontroller(MicrocontrollerFactory.createMicrocontroller("atmega32"));
        builder.setDisplay(DisplayFactory.createDisplay("lcd"));
        builder.setIdentification(IdentificationFactory.createIdentification("rfid"));
        builder.setInternet(InternetFactory.createInternet(internet));
        builder.setStorage(StorageFactory.createStorage("sd_card"));
        builder.setController(ControllerFactory.createController("manual"));
        builder.setFramework(WebServerFactory.createWebServer(framework));
    }

    public void construct_Standard(Builder builder) {
        builder.setMicrocontroller(MicrocontrollerFactory.createMicrocontroller("arduino_mega"));
        builder.setDisplay(DisplayFactory.createDisplay("led"));
        builder.setIdentification(IdentificationFactory.createIdentification("rfid"));

        builder.setInternet(InternetFactory.createInternet(internet));
        builder.setStorage(StorageFactory.createStorage("sd_card"));
        builder.setController(ControllerFactory.createController("manual"));
        builder.setFramework(WebServerFactory.createWebServer(framework));
    }

    public void construct_Advanced(Builder builder) {
        builder.setMicrocontroller(MicrocontrollerFactory.createMicrocontroller("raspberry_pi"));
        builder.setDisplay(DisplayFactory.createDisplay("oled"));
        builder.setIdentification(IdentificationFactory.createIdentification("nfc"));

        builder.setInternet(InternetFactory.createInternet(internet));
        builder.setStorage(StorageFactory.createStorage("internal_storage"));
        builder.setController(ControllerFactory.createController("touch"));
        builder.setFramework(WebServerFactory.createWebServer(framework));
    }

    public void construct_Premium(Builder builder) {
        builder.setMicrocontroller(MicrocontrollerFactory.createMicrocontroller("raspberry_pi"));
        builder.setDisplay(DisplayFactory.createDisplay("touch_screen"));
        builder.setIdentification(IdentificationFactory.createIdentification("nfc"));

        builder.setInternet(InternetFactory.createInternet(internet));
        builder.setStorage(StorageFactory.createStorage("internal_storage"));
        builder.setController(ControllerFactory.createController("touch"));
        builder.setFramework(WebServerFactory.createWebServer(framework));
    }
}
