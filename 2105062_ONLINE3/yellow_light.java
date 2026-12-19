public class yellow_light implements state {
    public String name;
    public traffic_system ts;

    public yellow_light(traffic_system ts) {
        this.ts=ts;
        name="green";
    }
    @Override
    public void light(){
      System.out.println("yellow");
      ts.setState(new green_light(ts));
      ts.run();
    }
    
    
}