package Task_1;
import java.util.*;
import java.util.concurrent.*;


class Genre {
    private final String name;
    private final Set<Observer> observers;
    private final List<String> movies;

    public Genre(String name) {
        this.name = name;
        this.observers = ConcurrentHashMap.newKeySet(); 
        this.movies = new ArrayList<>();
    }

    public String getName() {
        return name;
    }

    public Set<Observer> getObservers() {
        return observers;
    }

    public void addObserver(Observer observer) {
        observers.add(observer);
        //System.out.println("observer "+observer+" added in "+this.getName()+" genre");
    }

    public void removeObserver(Observer observer) {
        observers.remove(observer);
    }

    public List<String> getMovies() {
        return movies;  
    }

    // public void notifyRespectiveObservers(String moviename){
    //     for (Observer observer : this.getObservers()) {
    //         new Thread(() -> observer.update(moviename, this));
    //     }
    // }
    
    @Override
    public String toString(){
        return this.name;
    }

    public void addMovie(String movieName) {
        movies.add( movieName);
        System.out.println(movieName+" is added to "+this.name);
    }

    
}