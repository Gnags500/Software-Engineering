package Task_1;

import java.util.*;

class DesiFlix implements Subject {
    private final Map<String, Genre> genres;  
    //private final NotificationService notificationService;

    public DesiFlix() {
        this.genres = new HashMap<>();
        //this.notificationService = new NotificationService();
        Genre[] defaultGenres = {
            new Genre("Thriller"),
            new Genre("Horror"),
            new Genre("Comedy")
        };
        
        for (Genre genre : defaultGenres) {
            genres.put(genre.getName(), genre);  
        }
    }

    @Override
    public void registerObserver(Observer observer, Genre genre) {
        genre.addObserver(observer);  
    }

    @Override
    public void removeObserver(Observer observer, Genre genre) {
        genre.removeObserver(observer);  
    }

    @Override
    public void notifyObservers(String movieName, Genre genre) {
        //notificationService.notifyObservers(movieName, genre);  
        for (Observer observer : genre.getObservers()) {
            //lnhiSystem.out.println("notifying");
            new Thread(() -> observer.update(movieName, genre)).start();;
        }
    }

    public Genre getGenre(String name) {
        return genres.get(name); 
    }

    public void uploadMovie(String movieName, String genreName) {
        Genre genre = genres.get(genreName);
        if (genre == null) {
            System.out.println("Genre not found: " + genreName);
            return;
        }
        System.out.println("Uploading movie: " + movieName + " (" + genre.getName() + ")....");
        
        notifyObservers(movieName, genre);  
        genre.addMovie(movieName);
    }

    // public void shutdown() {
    //     notificationService.shutdown(); 
    // }
}