// Learn About
// Static Member (prop & method)
// Access Modifier

// Exercise - Need to track the active rides in Uber
class Ride {
    private static _activeRides : number = 0;

    start(){
        Ride._activeRides++;
    }

    stop(){
        Ride._activeRides--;
    }

    static get activeRides() {
        return Ride._activeRides;
    }

}

let ride1 = new Ride();
ride1.start();

let ride2 = new Ride();
ride2.start();

console.log(Ride.activeRides); //2
ride1.stop();
console.log(Ride.activeRides); //1
ride2.stop();
console.log(Ride.activeRides); //0
// We can't achieve this without STATIC MEMBER