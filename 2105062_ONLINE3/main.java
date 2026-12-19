public class main {
    public static void main(String[] args) {
        traffic_system ts=new traffic_system();
        ts.setState(new red_light(ts));
        ts.run();
    }
}
