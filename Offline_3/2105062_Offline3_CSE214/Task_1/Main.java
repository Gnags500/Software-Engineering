package Task_1;

public class Main {
    public static void main(String[] args) {
        DesiFlix desiFlix = new DesiFlix();
        Observer user1 = new User("User1");
        Observer user2 = new User("User2");
        Observer user3 = new User("User3");

        Genre thriller = desiFlix.getGenre("Thriller");
        Genre horror = desiFlix.getGenre("Horror");
        Genre comedy = desiFlix.getGenre("Comedy");
        desiFlix.registerObserver(user1, thriller);  
        desiFlix.registerObserver(user1, horror);    

        desiFlix.registerObserver(user2, comedy);    

        desiFlix.registerObserver(user3, thriller);  
        desiFlix.registerObserver(user3, comedy);
        

        desiFlix.uploadMovie("Mission Impossible", "Thriller");
        desiFlix.uploadMovie("Haunted Mansion", "Horror");
        desiFlix.uploadMovie("Baby's Day Out", "Comedy");
        try {
            Thread.sleep(1000); 
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            System.err.println("Interrupted while waiting for notifications");
        }
        System.out.println("All notifications sent!");
    }
}
