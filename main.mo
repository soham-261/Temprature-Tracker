import Time "mo:core/Time";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type TemperatureReading = {
    location : Text;
    temperature : Float;
    timestamp : Time.Time;
    unit : Text; // "C" for Celsius, "F" for Fahrenheit
  };

  module TemperatureReading {
    public func compareByTimestamp(a : TemperatureReading, b : TemperatureReading) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let readings = Map.empty<Text, [TemperatureReading]>();

  public shared ({ caller }) func addReading(location : Text, temperature : Float, unit : Text) : async () {
    let timestamp = Time.now();

    let newReading : TemperatureReading = {
      location;
      temperature;
      timestamp;
      unit;
    };

    let existingReadings = switch (readings.get(location)) {
      case (null) { [] };
      case (?list) { list };
    };

    let updatedReadings = [newReading].concat(existingReadings);
    readings.add(location, updatedReadings);
  };

  public query ({ caller }) func getAllReadings() : async [(Text, [TemperatureReading])] {
    readings.toArray();
  };

  public query ({ caller }) func getLatestReading(location : Text) : async TemperatureReading {
    switch (readings.get(location)) {
      case (null) { Runtime.trap("No readings found for location " # location) };
      case (?locationReadings) {
        if (locationReadings.size() > 0) {
          locationReadings[0];
        } else {
          Runtime.trap("Latest reading not found for location " # location);
        };
      };
    };
  };

  public query ({ caller }) func getHistoryForLocation(location : Text) : async [TemperatureReading] {
    switch (readings.get(location)) {
      case (null) { [] };
      case (?list) {
        list.sort(TemperatureReading.compareByTimestamp);
      };
    };
  };
};
