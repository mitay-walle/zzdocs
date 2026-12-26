# Global variables

The engine supports `setGlobal` and `beginIf_global`. Neither command appears in the original database scripts.

## Internal workings

The two script commands are implemented in the executable and do set one of 49 variables saved in a special class. They are also saved as end section of every savefile, but the values of the variables stay zero. Every variable has an internal change counter which is initialized to a random value (for reasons unknown) between 0 and 2^16.

It stands to reason that this system was deprecated as numeric variable identifiers are not very user-friendly.
