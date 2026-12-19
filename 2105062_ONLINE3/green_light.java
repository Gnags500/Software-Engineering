public class green_light implements  state{
    public String name;
    public traffic_system ts;
    

    public green_light(traffic_system ts) {
        this.ts=ts;
        name="green";
    }
    @Override
    public void light(){
      System.out.println("green light");
      ts.setState(new red_light(ts));
      ts.run();
    }
    
    
}
