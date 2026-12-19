package Task_1;

interface Subject {
    void registerObserver(Observer observer, Genre genre);
    void removeObserver(Observer observer, Genre genre);
    void notifyObservers(String movieName, Genre genre);
}

