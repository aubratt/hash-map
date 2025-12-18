class HashMap {
  constructor() {
    this.capacity = 16;
    this.loadFactor = 0.75;
    this.buckets = new Array(this.capacity);
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }
    return hashCode;
  }

  set(key, value) {
    // Add entry to a bucket or update its value

    // Get hash code to determine which bucket this will be stored in
    const hashCode = this.hash(key);
    // If there is no data in this bucket yet, create empty array to store in
    if (this.buckets[hashCode] === undefined) {
      this.buckets[hashCode] = [];
    }
    // If key already exists in bucket, replace value only
    // Otherwise, add entry to bucket
    for (let i = 0; i < this.buckets[hashCode].length; i++) {
      if (this.buckets[hashCode][i].key === key) {
        this.buckets[hashCode][i].value = value;
        return;
      }
    }
    this.buckets[hashCode].push({ key, value });
    // Check if max capacity has been reached
    const length = this.length();
    const maxCapacity = this.capacity * this.loadFactor;
    // If max capacity has been reached, increase capacity by 16 and redistribute entries
    if (length > maxCapacity) {
      this.capacity *= 2;
      const newBuckets = new Array(this.capacity);
      this.buckets.forEach((bucket) => {
        bucket.forEach((entry) => {
          const hashCode = this.hash(entry.key);
          if (newBuckets[hashCode] === undefined) {
            newBuckets[hashCode] = [];
          }
          newBuckets[hashCode].push({ key: entry.key, value: entry.value });
        });
      });
      this.buckets = newBuckets;
    }
  }

  get(key) {
    // Returns the value assigned to this key

    // Get hash code to determine which bucket to search
    const hashCode = this.hash(key);
    // If there is no data in this bucket yet, return null
    if (this.buckets[hashCode] === undefined) {
      return null;
    }
    // Iterate through bucket until key is found
    for (let i = 0; i < this.buckets[hashCode].length; i++) {
      if (this.buckets[hashCode][i].key === key) {
        return this.buckets[hashCode][i].value;
      }
    }
    // If key was not found, return null
    return null;
  }

  has(key) {
    // Returns true or false based on whether or not key is in hash map

    // Get hash code to determine which bucket to search
    const hashCode = this.hash(key);
    // If there is no data in this bucket yet, return false
    if (this.buckets[hashCode] === undefined) {
      return false;
    }
    // Iterate through bucket until key is found
    for (let i = 0; i < this.buckets[hashCode].length; i++) {
      if (this.buckets[hashCode][i].key === key) {
        return true;
      }
    }
    // If key was not found, return false
    return false;
  }

  remove(key) {
    // Removes entry from hash map
    // Returns true if successful removal, false if entry not found

    // Get hash code to determine which bucket to search
    const hashCode = this.hash(key);
    // If there is no data in this bucket yet, return false
    if (this.buckets[hashCode] === undefined) {
      return false;
    }
    // Iterate through bucket until key is found
    for (let i = 0; i < this.buckets[hashCode].length; i++) {
      if (this.buckets[hashCode][i].key === key) {
        this.buckets[hashCode].splice(i, 1);
        return true;
      }
    }
    // If key was not found, return false
    return false;
  }

  length() {
    // Returns number of entries in hash map

    let length = 0;
    // Iterate through each bucket
    this.buckets.forEach((bucket) => {
      // Add bucket length to overall length
      length += bucket.length;
    });

    return length;
  }

  clear() {
    // Removes all entries from hash map

    this.buckets = new Array(16);
  }

  keys() {
    // Returns an array containing all keys in hash map

    let keys = [];
    // Iterate through each bucket
    this.buckets.forEach((bucket) => {
      // Iterate through each entry
      bucket.forEach((entry) => {
        // Push each key to the keys array
        keys.push(entry.key);
      });
    });
    return keys;
  }

  values() {
    // Returns an array containing all values in hash map

    let values = [];
    // Iterate through each bucket
    this.buckets.forEach((bucket) => {
      // Iterate through each entry
      bucket.forEach((entry) => {
        // Push each key to the values array
        values.push(entry.value);
      });
    });
    return values;
  }

  entries() {
    // Returns an array containing all entries in hash map

    let entries = [];
    // Iterate through each bucket
    this.buckets.forEach((bucket) => {
      // Iterate through each entry
      bucket.forEach((entry) => {
        // Push each key to the entries array
        entries.push([entry.key, entry.value]);
      });
    });
    return entries;
  }
}

class HashSet {
  constructor() {
    this.map = new HashMap();
  }

  set(key) {
    this.map.set(key, true);
  }

  has(key) {
    return this.map.has(key);
  }

  remove(key) {
    return this.map.remove(key);
  }

  length() {
    return this.map.length();
  }

  clear() {
    this.map.clear();
  }

  keys() {
    return this.map.keys();
  }
}

const test = new HashMap();
test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

test.set("kite", "rainbow");

test.set("moon", "silver");

test.set("apple", "green");
test.set("banana", "brown");
test.set("dog", "white");
test.set("hat", "blue");

const hashSet = new HashSet();
console.log(hashSet.set("Hello"));
console.log(hashSet.length());
console.log(hashSet.keys());