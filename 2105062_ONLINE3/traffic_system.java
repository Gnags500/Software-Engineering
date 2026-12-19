public class traffic_system {
    public state st;
    public traffic_system(state st){
        this.st=st;
    }
    public traffic_system(){
        this.st=null;
    }
    public void run(){
        System.out.println("turning on light ");
        st.light();
    }
    public void setState(state st){
        this.st=st;
    }
}
