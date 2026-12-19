package controller_package;

public class Touch implements Controller {
    private String controllerName;

    public Touch() {
        this.controllerName = "Touch controller";
    }

    @Override
    public String getControllerName() {
        return controllerName;
    }

   

    @Override
    public String toString() {
        return  controllerName;
    }
}
