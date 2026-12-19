package controller_package;

public class Manual implements Controller {
    private String controllerName;

    public Manual() {
        this.controllerName = "manual controller";
    }

    @Override
    public String getControllerName() {
        return controllerName;
    }

    @Override
    public String toString() {
        return controllerName;
    }
}
