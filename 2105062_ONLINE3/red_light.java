public class red_light implements state {
    public String name;
    public traffic_system ts;

    public red_light(traffic_system ts) {
        this.ts=ts;
        name="red";
    }
    @Override
    public void light(){
      System.out.println("green light");
      ts.setState(new yellow_light(ts));
      ts.run();
    }
    
    
}