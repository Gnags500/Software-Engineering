package Task_1;

class User implements Observer {
    private final String userId;

    public User(String userId) {
        this.userId = userId;
    }

    @Override
    public void update(String movieName, Genre genre) {
        //System.out.println(" in observer update");
        System.out.println("Notification to " + userId + ": New movie in " + genre + " - " + movieName);
    }

    public String toString() {
        return userId;
    }
}
