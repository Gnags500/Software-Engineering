package Builder_package;

import controller_package.*;
import display_package.*;
import identification_package.*;
import internet_package.*;
import Microcontroller_package.*;
import product_package.*;
import storage_package.*;
import web_server_package.*;

public interface Builder {

void setMicrocontroller(Microcontroller microcontroller);
void setDisplay(Display display);
void setIdentification(Identification identification);
void setInternet(Internet internet);
void setStorage(Storage storage);
void setController(Controller controller);
void setFramework(web_server framework);
Product get_Product();



}
