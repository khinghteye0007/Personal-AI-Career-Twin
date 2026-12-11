import { InterviewQuestion } from '../types';

export const initialInterviewQuestions: InterviewQuestion[] = [
  // ==========================================
  // 1. CORE JAVA
  // ==========================================
  {
    id: 'java-jdk-jre-jvm',
    category: 'Core Java',
    difficulty: 'Beginner',
    question: 'What is the difference between JDK, JRE, and JVM in Java?',
    shortAnswer:
      'JVM executes bytecode; JRE provides the runtime environment (JVM + standard libraries); JDK is the complete development kit (JRE + compiler `javac` + tools).',
    detailedAnswer:
      '1. **JVM (Java Virtual Machine)**: An abstract machine that provides the runtime execution environment for Java bytecode (`.class` files). It is platform-dependent (different for Windows, Linux, Mac).\n' +
      '2. **JRE (Java Runtime Environment)**: Contains the JVM along with core Java class libraries (like `rt.jar`) and supporting files needed to run Java programs. It does not include development tools like compilers.\n' +
      '3. **JDK (Java Development Kit)**: A full-featured software development environment that includes the JRE, the Java compiler (`javac`), archiver (`jar`), documentation generator (`javadoc`), and debugger (`jdb`). Developers need JDK; end users only need JRE.',
    codeSnippet: {
      language: 'bash',
      code: '# Compilation (JDK)\njavac Main.java -> Produces Main.class (Bytecode)\n\n# Execution (JVM via JRE)\njava Main       -> Executes Bytecode on CPU',
    },
    keyConcepts: ['JVM', 'JRE', 'JDK', 'Bytecode', 'javac', 'Platform Independence'],
    sampleFollowUps: [
      'Why is Java called platform independent while JVM is platform dependent?',
      'What is JIT (Just-In-Time) compiler in JVM?',
    ],
    commonMistakes: [
      'Confusing JRE with JDK when setting up development environments.',
      'Assuming the JVM itself is platform-independent (the bytecode is platform-independent, but the JVM binary is OS-specific).',
    ],
  },
  {
    id: 'java-string-immutability',
    category: 'Core Java',
    difficulty: 'Beginner',
    question: 'Why is String immutable in Java, and how does the String Constant Pool work?',
    shortAnswer:
      'Strings cannot be modified after creation for security, thread safety, caching in the String Constant Pool (SCP), and reliable HashMap key hashing.',
    detailedAnswer:
      'In Java, `String` objects are immutable—once created, their character sequence cannot be altered.\n\n' +
      '**Why Immutability Matters**:\n' +
      '1. **String Constant Pool (SCP)**: Located in Heap memory, identical string literals share the same memory address, drastically reducing memory footprint.\n' +
      '2. **Security**: Strings store database credentials, file paths, and network URLs. Immutability prevents unauthorized alteration by malicious references.\n' +
      '3. **Thread Safety**: Multiple threads can safely read a shared string without synchronization overhead.\n' +
      '4. **HashCode Caching**: String calculates `hashCode()` once and caches it, making `HashMap` and `HashSet` lookups O(1) and consistent.',
    codeSnippet: {
      language: 'java',
      code: 'String s1 = "HireHub"; // Placed in String Constant Pool\nString s2 = "HireHub"; // Reuses s1 reference in SCP\nSystem.out.println(s1 == s2); // true (same reference)\n\nString s3 = new String("HireHub"); // Creates new object in Heap\nSystem.out.println(s1 == s3); // false (different addresses)\nSystem.out.println(s1.equals(s3)); // true (same content)',
    },
    keyConcepts: ['Immutability', 'String Constant Pool', 'Thread Safety', 'HashCode Caching', 'new vs Literal'],
    sampleFollowUps: [
      'What is the difference between String, StringBuilder, and StringBuffer?',
      'What does String.intern() method do?',
    ],
    commonMistakes: [
      'Using `==` instead of `.equals()` when comparing user-inputted strings.',
      'Performing multiple string concatenations inside a loop with `+` instead of `StringBuilder`.',
    ],
  },
  {
    id: 'java-equals-vs-double-equals',
    category: 'Core Java',
    difficulty: 'Beginner',
    question: 'What is the difference between `==` operator and `.equals()` method in Java?',
    shortAnswer:
      '`==` compares reference memory addresses (or primitive values), whereas `.equals()` is a method designed to compare object state / value equality.',
    detailedAnswer:
      '1. **`==` Operator**: A binary operator in Java. For primitives (like `int`, `boolean`), it checks value equality (`5 == 5`). For reference objects, it checks whether both references point to the exact same memory location on the heap.\n' +
      '2. **`.equals()` Method**: Defined in `java.lang.Object`. By default, `Object.equals()` uses `==` (reference equality). However, classes like `String`, `Integer`, and custom entities override `.equals()` to provide meaningful logical value equality.\n\n' +
      '**Contract with `hashCode()`**: If two objects are equal according to `.equals()`, they MUST return the same integer from `hashCode()`.',
    codeSnippet: {
      language: 'java',
      code: 'String a = new String("Java");\nString b = new String("Java");\n\nSystem.out.println(a == b);      // false (different heap memory addresses)\nSystem.out.println(a.equals(b));  // true (same character sequence content)',
    },
    keyConcepts: ['Reference Equality', 'Value Equality', 'hashCode Contract', 'Object class override'],
    sampleFollowUps: [
      'What happens if you override equals() but forget to override hashCode() in a HashMap?',
      'How does null-safe Objects.equals(a, b) prevent NullPointerException?',
    ],
    commonMistakes: [
      'Assuming `.equals()` always compares values even on custom classes that did not override `equals()`.',
    ],
  },
  {
    id: 'java-final-finally-finalize',
    category: 'Core Java',
    difficulty: 'Intermediate',
    question: 'Explain the difference between `final`, `finally`, and `finalize` in Java.',
    shortAnswer:
      '`final` is an access modifier for immutability; `finally` is a cleanup block in exception handling; `finalize()` is a deprecated Garbage Collector method.',
    detailedAnswer:
      '1. **`final` (Keyword / Modifier)**:\n' +
      '   - **Variable**: Becomes a constant and cannot be reassigned once initialized.\n' +
      '   - **Method**: Cannot be overridden by subclasses.\n' +
      '   - **Class**: Cannot be inherited (e.g., `final class String`).\n' +
      '2. **`finally` (Block)**:\n' +
      '   - A code block accompanying `try` and `catch` that is guaranteed to execute, regardless of whether an exception was thrown or caught. Used for closing database connections, streams, and socket handles.\n' +
      '3. **`finalize()` (Method)**:\n' +
      '   - A method in `java.lang.Object` invoked by the Garbage Collector before reclaiming an object. Deprecated since Java 9 and removed in recent releases in favor of `AutoCloseable` / `Cleaner`.',
    codeSnippet: {
      language: 'java',
      code: 'final int MAX_CONNECTIONS = 50; // Constant\n\ntry {\n    // Open resource\n} catch (Exception e) {\n    // Handle error\n} finally {\n    // Always executed for resource cleanup\n}',
    },
    keyConcepts: ['final modifier', 'finally block', 'finalize method', 'Resource Cleanup'],
    sampleFollowUps: [
      'Is there any situation where the finally block will not execute?',
      'How does Java 7 try-with-resources replace finally for AutoCloseables?',
    ],
    commonMistakes: [
      'Believing `finalize()` guarantees immediate object destruction.',
      'Calling `System.exit(0)` and expecting `finally` to run (System.exit terminates the JVM immediately).',
    ],
  },
  {
    id: 'java-heap-vs-stack-memory',
    category: 'Core Java',
    difficulty: 'Intermediate',
    question: 'What is the difference between Heap Memory and Stack Memory in Java?',
    shortAnswer:
      'Stack stores primitive values and method call frames/references with LIFO lifecycle; Heap stores all instantiated objects and is managed by Garbage Collection.',
    detailedAnswer:
      '1. **Stack Memory**:\n' +
      '   - Each thread has its own private Stack.\n' +
      '   - Stores local primitive variables and references to objects living on the Heap.\n' +
      '   - Allocations and deallocations follow LIFO (Last-In-First-Out) with method execution.\n' +
      '   - Fast access; throws `StackOverflowError` if recursion is too deep.\n\n' +
      '2. **Heap Memory**:\n' +
      '   - Shared across all threads in the JVM application.\n' +
      '   - Stores all object instances (created with `new`), arrays, and instance variables.\n' +
      '   - Managed dynamically by the Garbage Collector (GC).\n' +
      '   - Throws `OutOfMemoryError: Java heap space` when memory is exhausted.',
    codeSnippet: {
      language: 'java',
      code: 'public void process() {\n    int count = 10;                // Primitive stored in Stack\n    Applicant app = new Applicant(); // \'app\' ref in Stack, Object in Heap\n}',
    },
    keyConcepts: ['Stack Memory', 'Heap Memory', 'Thread-safety', 'Garbage Collection', 'StackOverflowError'],
    sampleFollowUps: [
      'Where are static variables stored in Java 8+?',
      'What are the different generations in Java Heap (Young, Old/Tenured, Metaspace)?',
    ],
    commonMistakes: [
      'Thinking objects themselves are created on the stack when declared inside a method.',
    ],
  },

  // ==========================================
  // 2. OBJECT-ORIENTED PROGRAMMING (OOP)
  // ==========================================
  {
    id: 'oop-four-pillars',
    category: 'OOP',
    difficulty: 'Beginner',
    question: 'What are the four pillars of OOP, and how are they implemented in Java?',
    shortAnswer:
      'Encapsulation (data hiding), Abstraction (hiding implementation), Inheritance (code reuse), and Polymorphism (one interface, multiple behaviors).',
    detailedAnswer:
      '1. **Encapsulation**: Bundling data (fields) and methods operating on that data into a single unit, restricting direct access using private access modifiers with public getters/setters.\n' +
      '2. **Abstraction**: Hiding internal complexity and exposing only essential features to the user using Abstract Classes and Interfaces (e.g., `UserRepository` interface hiding SQL queries).\n' +
      '3. **Inheritance**: Mechanism where a child class acquires properties and behaviors from a parent class using `extends`, promoting code reusability.\n' +
      '4. **Polymorphism**: Ability for an object to take many forms. Subdivided into:\n' +
      '   - *Compile-time (Static)*: Method Overloading (same method name, different parameters).\n' +
      '   - *Runtime (Dynamic)*: Method Overriding (subclass provides specific implementation of parent method using `@Override`).',
    codeSnippet: {
      language: 'java',
      code: '// Polymorphism in action\nList<String> names = new ArrayList<>(); // Interface reference, concrete implementation',
    },
    keyConcepts: ['Encapsulation', 'Abstraction', 'Inheritance', 'Polymorphism', 'Overloading', 'Overriding'],
    sampleFollowUps: [
      'Can we achieve multiple inheritance in Java? If yes, how?',
      'Why is tight inheritance coupling discouraged in favor of Composition?',
    ],
    commonMistakes: [
      'Confusing Abstraction (hiding implementation details) with Encapsulation (hiding internal state).',
    ],
  },
  {
    id: 'oop-abstract-class-vs-interface',
    category: 'OOP',
    difficulty: 'Beginner',
    question: 'What is the difference between an Abstract Class and an Interface in Java?',
    shortAnswer:
      'Abstract classes represent "is-a" identity with state/constructors; Interfaces represent "can-do" contracts supporting multiple inheritance and Java 8 default/static methods.',
    detailedAnswer:
      '| Feature | Abstract Class | Interface |\n' +
      '| :--- | :--- | :--- |\n' +
      '| **Inheritance** | Single inheritance (`extends`) | Multiple inheritance (`implements`) |\n' +
      '| **Fields** | Can have instance fields (state) | Only `public static final` constants |\n' +
      '| **Constructors** | Can have constructors | Cannot have constructors |\n' +
      '| **Methods** | Abstract, concrete, protected methods | Abstract methods + `default` and `static` methods (Java 8+) |\n' +
      '| **Purpose** | Base template for closely related classes | Behavioral contract across unrelated classes |',
    codeSnippet: {
      language: 'java',
      code: 'public interface PaymentService {\n    void processPayment(double amount); // Abstract\n    default void logTransaction() { System.out.println("Txn logged"); } // Default\n}',
    },
    keyConcepts: ['Abstract Class', 'Interface', 'default methods', 'Multiple Inheritance', 'Contract vs Base'],
    sampleFollowUps: [
      'Why were default methods introduced in Java 8 interfaces?',
      'What is a Functional Interface, and what is @FunctionalInterface annotation?',
    ],
    commonMistakes: [
      'Thinking interfaces cannot have any method bodies in modern Java (Java 8 introduced default and static methods, Java 9 introduced private methods).',
    ],
  },
  {
    id: 'oop-diamond-problem',
    category: 'OOP',
    difficulty: 'Intermediate',
    question: 'What is the Diamond Problem, and how does Java prevent it?',
    shortAnswer:
      'The Diamond Problem occurs when a class inherits ambiguous methods from multiple parents. Java disallows multiple class inheritance and requires explicit overriding if two interfaces share duplicate default methods.',
    detailedAnswer:
      'When class `D` inherits from classes `B` and `C`, and both `B` and `C` inherit from class `A` and override a method `display()`, class `D` does not know which version to execute.\n\n' +
      '**Java Solution**:\n' +
      '1. Java prohibits multiple class inheritance (`class D extends B, C` is a compilation error).\n' +
      '2. If class `D` implements two interfaces `B` and `C` that provide conflicting `default` methods with the same signature, the compiler forces `D` to override the method and explicitly specify which interface to call (`B.super.display()`).',
    codeSnippet: {
      language: 'java',
      code: 'interface A { default void show() { System.out.println("A"); } }\ninterface B { default void show() { System.out.println("B"); } }\n\nclass C implements A, B {\n    @Override\n    public void show() {\n        A.super.show(); // Resolves ambiguity explicitly\n    }\n}',
    },
    keyConcepts: ['Diamond Problem', 'Multiple Inheritance', 'default method conflict', 'Super syntax'],
    sampleFollowUps: [
      'What happens if a class extends a superclass and implements an interface with identical method signatures?',
    ],
    commonMistakes: [
      'Assuming the compiler picks the first interface listed in the `implements` clause automatically.',
    ],
  },

  // ==========================================
  // 3. COLLECTIONS FRAMEWORK
  // ==========================================
  {
    id: 'coll-list-set-map',
    category: 'Collections',
    difficulty: 'Beginner',
    question: 'Explain the difference between List, Set, and Map in Java Collections.',
    shortAnswer:
      'List is an ordered collection allowing duplicates; Set is an unordered collection of unique elements; Map stores key-value pairs with unique keys.',
    detailedAnswer:
      '1. **List (`java.util.List`)**:\n' +
      '   - Ordered collection preserving insertion order.\n' +
      '   - Allows duplicate elements and positional index access (`get(i)`).\n' +
      '   - *Implementations*: `ArrayList` (dynamic array), `LinkedList` (doubly linked list), `Vector`.\n\n' +
      '2. **Set (`java.util.Set`)**:\n' +
      '   - Unordered collection storing unique elements only (no duplicates).\n' +
      '   - *Implementations*: `HashSet` (backed by HashMap, O(1)), `LinkedHashSet` (maintains insertion order), `TreeSet` (sorted order using Red-Black Tree, O(log n)).\n\n' +
      '3. **Map (`java.util.Map`)**:\n' +
      '   - Not a subtype of `Collection` interface.\n' +
      '   - Stores key-value mappings where keys are strictly unique.\n' +
      '   - *Implementations*: `HashMap` (unordered, fast), `LinkedHashMap` (insertion order), `TreeMap` (sorted keys).',
    codeSnippet: {
      language: 'java',
      code: 'List<String> list = new ArrayList<>(List.of("A", "B", "A")); // [A, B, A]\nSet<String> set = new HashSet<>(list);                         // [A, B]\nMap<String, Integer> map = new HashMap<>();\nmap.put("A", 1); map.put("B", 2);                              // {A=1, B=2}',
    },
    keyConcepts: ['List', 'Set', 'Map', 'Duplicates', 'Ordering', 'Hashing'],
    sampleFollowUps: [
      'What is the time complexity of contains() in ArrayList vs HashSet?',
      'How does TreeSet sort elements without throwing ClassCastException?',
    ],
    commonMistakes: [
      'Assuming `Map` extends `java.util.Collection` (Map has its own independent hierarchy).',
    ],
  },
  {
    id: 'coll-arraylist-vs-linkedlist',
    category: 'Collections',
    difficulty: 'Beginner',
    question: 'What is the difference between ArrayList and LinkedList in Java?',
    shortAnswer:
      'ArrayList uses a resizable dynamic array with O(1) random access; LinkedList uses a doubly linked list with O(1) insertion/deletion at ends but O(n) traversal.',
    detailedAnswer:
      '| Metric | ArrayList | LinkedList |\n' +
      '| :--- | :--- | :--- |\n' +
      '| **Internal Structure** | Resizable Dynamic Array | Doubly Linked List Node pointers |\n' +
      '| **Random Access `get(i)`** | **O(1)** (Direct index calculation) | **O(n)** (Sequential pointer traversal) |\n' +
      '| **Insertion at End `add()`** | **O(1)** amortized (resizes at 1.5x) | **O(1)** (pointer update) |\n' +
      '| **Insertion in Middle** | **O(n)** (requires array shifting) | **O(n)** (find index) + O(1) link update |\n' +
      '| **Memory Overhead** | Low (contiguous array blocks) | Higher (each Node stores item + next + prev) |\n\n' +
      '**Recommendation**: Use `ArrayList` by default unless high-frequency head/middle insertion without index access is required.',
    codeSnippet: {
      language: 'java',
      code: '// ArrayList: Best for read-heavy retrieval\nList<String> list = new ArrayList<>(100);\n\n// LinkedList: Implements Deque for queue/stack use\nDeque<String> queue = new LinkedList<>();',
    },
    keyConcepts: ['Dynamic Array', 'Doubly Linked List', 'Random Access', 'Amortized O(1)', 'Memory Locality'],
    sampleFollowUps: [
      'How does ArrayList resize when its capacity is exceeded?',
      'Why is ArrayList generally faster than LinkedList even for insertions due to CPU cache locality?',
    ],
    commonMistakes: [
      'Assuming LinkedList is always faster for additions without considering the O(n) traversal to find the node.',
    ],
  },
  {
    id: 'coll-hashmap-internal-working',
    category: 'Collections',
    difficulty: 'Intermediate',
    question: 'How does HashMap work internally in Java 8+?',
    shortAnswer:
      'HashMap uses an array of buckets with hashing (`hash()`), handles collisions via LinkedList chaining, and treeifies long buckets into Red-Black Trees (O(log n)) when bucket size ≥ 8.',
    detailedAnswer:
      '1. **Bucket Array (`Node<K,V>[] table`)**: Default initial capacity is 16 with a load factor of 0.75 (resizes at 12 entries).\n' +
      '2. **Hashing & Indexing**:\n' +
      '   - Calculates `hash = key.hashCode() ^ (hash >>> 16)`.\n' +
      '   - Finds bucket index: `index = (n - 1) & hash`.\n' +
      '3. **Collision Handling**:\n' +
      '   - If multiple keys map to the same bucket index, entries form a LinkedList (Chaining).\n' +
      '   - Checks `.equals()` to update existing key or append new Node.\n' +
      '4. **Java 8 Treeification Optimization**:\n' +
      '   - When a single bucket chain reaches **8 elements** (and total table capacity ≥ 64), the linked list converts into a **Red-Black Tree (`TreeNode`)**.\n' +
      '   - Reduces worst-case lookup time from **O(n)** to **O(log n)** during hash collisions.\n' +
      '   - Converts back to linked list (untreeify) if size drops to 6.',
    codeSnippet: {
      language: 'java',
      code: 'HashMap<String, Integer> map = new HashMap<>();\nmap.put("Java", 100); // 1. hash("Java") -> 2. index -> 3. store Node(K,V,hash,next)',
    },
    keyConcepts: ['Hashing', 'Buckets', 'Collision Chaining', 'Treeification', 'Load Factor 0.75', 'Red-Black Tree'],
    sampleFollowUps: [
      'What is load factor, and why is 0.75 chosen as the default?',
      'Why is HashMap not thread-safe, and what happens during concurrent put() in Java 7 vs 8?',
    ],
    commonMistakes: [
      'Forgetting that keys used in a HashMap must be immutable or have stable `hashCode()` implementations.',
    ],
  },

  // ==========================================
  // 4. EXCEPTION HANDLING
  // ==========================================
  {
    id: 'exc-checked-vs-unchecked',
    category: 'Exception Handling',
    difficulty: 'Beginner',
    question: 'What is the difference between Checked and Unchecked Exceptions in Java?',
    shortAnswer:
      'Checked exceptions extend `Exception` and must be handled at compile time; Unchecked exceptions extend `RuntimeException` and occur during execution due to logic errors.',
    detailedAnswer:
      '1. **Checked Exceptions (Compile-time)**:\n' +
      '   - Direct subclasses of `java.lang.Exception` (excluding `RuntimeException`).\n' +
      '   - The compiler enforces handling via `try-catch` or declaring with `throws`.\n' +
      '   - Represent recoverable external conditions (e.g., `IOException`, `SQLException`, `ClassNotFoundException`).\n\n' +
      '2. **Unchecked Exceptions (Runtime)**:\n' +
      '   - Subclasses of `java.lang.RuntimeException` and `java.lang.Error`.\n' +
      '   - Not checked by the compiler; usually indicate programming logic errors that should be fixed in code.\n' +
      '   - *Examples*: `NullPointerException`, `ArrayIndexOutOfBoundsException`, `IllegalArgumentException`, `ArithmeticException`.',
    codeSnippet: {
      language: 'java',
      code: '// Checked: Compiler demands handling\npublic void readFile() throws IOException {\n    FileReader file = new FileReader("data.txt");\n}\n\n// Unchecked: Runtime logic flaw\npublic int divide(int a, int b) {\n    return a / b; // May throw ArithmeticException at runtime if b == 0\n}',
    },
    keyConcepts: ['Checked Exception', 'Unchecked Exception', 'RuntimeException', 'try-catch', 'throws'],
    sampleFollowUps: [
      'Why does Spring Framework prefer Unchecked Exceptions for data access exceptions?',
      'What is the difference between Error and Exception in Java?',
    ],
    commonMistakes: [
      'Catching generic `Exception` or `Throwable` and swallowing the stack trace without logging.',
    ],
  },
  {
    id: 'exc-try-with-resources',
    category: 'Exception Handling',
    difficulty: 'Intermediate',
    question: 'How does `try-with-resources` work in Java, and what is the `AutoCloseable` interface?',
    shortAnswer:
      '`try-with-resources` automatically closes resources (like files or DB connections) declared in parentheses when the try block finishes, eliminating boilerplate finally blocks.',
    detailedAnswer:
      'Introduced in Java 7, `try-with-resources` ensures that any object implementing `java.lang.AutoCloseable` or `java.io.Closeable` has its `.close()` method invoked automatically upon exiting the block, even if exceptions occur.\n\n' +
      '**Key Advantages**:\n' +
      '1. Eliminates verbose, nested `finally` blocks.\n' +
      '2. Avoids resource leaks (connections, file descriptors, streams).\n' +
      '3. Properly preserves primary exceptions while attaching any secondary closure failures as **suppressed exceptions**.',
    codeSnippet: {
      language: 'java',
      code: '// Automatically closes BufferedReader when block completes\ntry (BufferedReader br = new BufferedReader(new FileReader("resume.txt"))) {\n    String line = br.readLine();\n    System.out.println(line);\n} catch (IOException e) {\n    logger.error("Failed to read file", e);\n}',
    },
    keyConcepts: ['try-with-resources', 'AutoCloseable', 'Resource Leaks', 'Suppressed Exceptions'],
    sampleFollowUps: [
      'Can you declare multiple resources in a single try-with-resources statement?',
      'In what order are multiple resources closed in try-with-resources?',
    ],
    commonMistakes: [
      'Manually calling `.close()` inside the try block when already using try-with-resources.',
    ],
  },

  // ==========================================
  // 5. DATA STRUCTURES & ALGORITHMS (DSA)
  // ==========================================
  {
    id: 'dsa-time-space-complexity',
    category: 'DSA',
    difficulty: 'Beginner',
    question: 'What is Big-O notation, and how do you analyze Time and Space Complexity in interviews?',
    shortAnswer:
      'Big-O represents the upper bound asymptotic growth rate of an algorithm\'s execution time or memory as input size n grows to infinity.',
    detailedAnswer:
      '**Common Complexity Classes (Best to Worst)**:\n' +
      '1. **O(1) - Constant**: Array index access `arr[i]`, HashMap lookup `map.get(k)`.\n' +
      '2. **O(log n) - Logarithmic**: Binary Search on sorted array, Balanced BST operations.\n' +
      '3. **O(n) - Linear**: Single loop over array, linear search.\n' +
      '4. **O(n log n) - Linearithmic**: Merge Sort, QuickSort (average), Heap Sort.\n' +
      '5. **O(n²) - Quadratic**: Nested loops (Bubble Sort, Selection Sort, checking all pairs).\n' +
      '6. **O(2ⁿ) - Exponential**: Recursive Fibonacci without memoization, generating all subsets.\n\n' +
      '**Interview Golden Rule**: Always state Time & Auxiliary Space complexity aloud before writing code.',
    codeSnippet: {
      language: 'java',
      code: '// O(n) Time, O(1) Space\npublic int findMax(int[] arr) {\n    int max = arr[0];\n    for (int num : arr) {\n        if (num > max) max = num;\n    }\n    return max;\n}',
    },
    keyConcepts: ['Big-O', 'Time Complexity', 'Space Complexity', 'Asymptotic Analysis', 'Worst Case'],
    sampleFollowUps: [
      'What is the difference between Big-O, Big-Theta (Θ), and Big-Omega (Ω)?',
      'What is Amortized Time Complexity (e.g. ArrayList.add)?',
    ],
    commonMistakes: [
      'Forgetting that auxiliary space includes recursive call stack frames in recursion.',
    ],
  },
  {
    id: 'dsa-binary-search-algorithm',
    category: 'DSA',
    difficulty: 'Beginner',
    question: 'How does Binary Search work, and what is its precondition and time complexity?',
    shortAnswer:
      'Binary search finds target in a **sorted array** in **O(log n)** time by repeatedly halving the search range between `low` and `high`.',
    detailedAnswer:
      '**Precondition**: The input array MUST be sorted.\n\n' +
      '**Algorithm Steps**:\n' +
      '1. Initialize `low = 0` and `high = arr.length - 1`.\n' +
      '2. Compute `mid = low + (high - low) / 2` (prevents integer overflow compared to `(low + high) / 2`).\n' +
      '3. If `arr[mid] == target`, return `mid`.\n' +
      '4. If `arr[mid] < target`, discard left half (`low = mid + 1`).\n' +
      '5. If `arr[mid] > target`, discard right half (`high = mid - 1`).\n' +
      '6. If `low > high`, target does not exist (return -1).',
    codeSnippet: {
      language: 'java',
      code: 'public int binarySearch(int[] arr, int target) {\n    int low = 0, high = arr.length - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (arr[mid] == target) return mid;\n        else if (arr[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}',
    },
    keyConcepts: ['Binary Search', 'O(log n)', 'Sorted Array', 'Integer Overflow Prevention', 'Two Pointers'],
    sampleFollowUps: [
      'How do you use Binary Search on a Rotated Sorted Array?',
      'What is Lower Bound and Upper Bound in Binary Search?',
    ],
    commonMistakes: [
      'Writing `int mid = (low + high) / 2`, which can cause integer overflow when `low + high > Integer.MAX_VALUE`.',
    ],
  },
  {
    id: 'dsa-linked-list-cycle-detection',
    category: 'DSA',
    difficulty: 'Intermediate',
    question: 'How do you detect a cycle in a Linked List using Floyd\'s Tortoise and Hare algorithm?',
    shortAnswer:
      'Use two pointers moving at different speeds (`slow` moves 1 step, `fast` moves 2 steps); if they meet, a cycle exists (O(n) time, O(1) space).',
    detailedAnswer:
      'Floyd\'s Cycle-Finding Algorithm uses two pointers:\n' +
      '1. **`slow` pointer**: Advances by **1 step** per iteration.\n' +
      '2. **`fast` pointer**: Advances by **2 steps** per iteration.\n\n' +
      '**Logic**:\n' +
      '- If there is no cycle, `fast` reaches `null` (end of list).\n' +
      '- If there is a cycle, the relative speed between `fast` and `slow` is 1 node per iteration. Inside the loop, `fast` will inevitably catch up and equal `slow`.\n' +
      '- **Complexity**: Time: **O(n)**, Space: **O(1)** (no HashSet required).',
    codeSnippet: {
      language: 'java',
      code: 'public boolean hasCycle(ListNode head) {\n    if (head == null || head.next == null) return false;\n    ListNode slow = head, fast = head;\n    while (fast != null && fast.next != null) {\n        slow = slow.next;\n        fast = fast.next.next;\n        if (slow == fast) return true; // Cycle detected!\n    }\n    return false;\n}',
    },
    keyConcepts: ['Fast and Slow Pointers', 'Floyd Algorithm', 'O(1) Auxiliary Space', 'Linked List Cycle'],
    sampleFollowUps: [
      'How do you find the starting node of the cycle in the linked list?',
      'How would you find the middle node of a linked list in one pass using two pointers?',
    ],
    commonMistakes: [
      'Forgetting to check `fast != null && fast.next != null` leading to `NullPointerException`.',
    ],
  },

  // ==========================================
  // 6. SQL & MYSQL
  // ==========================================
  {
    id: 'sql-joins-types',
    category: 'SQL/MySQL',
    difficulty: 'Beginner',
    question: 'Explain the different types of SQL Joins with examples.',
    shortAnswer:
      'INNER JOIN matches both tables; LEFT JOIN returns all left rows + matched right; RIGHT JOIN returns all right rows + matched left; FULL JOIN returns all rows from both.',
    detailedAnswer:
      '1. **INNER JOIN**: Returns only rows that have matching values in both tables.\n' +
      '2. **LEFT (OUTER) JOIN**: Returns all records from the left table, and matched records from the right table (unmatched right columns fill with `NULL`).\n' +
      '3. **RIGHT (OUTER) JOIN**: Returns all records from the right table, and matched records from the left table.\n' +
      '4. **FULL (OUTER) JOIN**: Returns all rows when there is a match in either left or right table.\n' +
      '5. **CROSS JOIN**: Produces Cartesian product of both tables (N × M rows).',
    codeSnippet: {
      language: 'sql',
      code: '-- Example from HireHub Job Portal:\nSELECT u.name, a.job_id, a.status\nFROM users u\nINNER JOIN applications a ON u.id = a.applicant_id\nWHERE a.status = \'SHORTLISTED\';',
    },
    keyConcepts: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN', 'ON clause', 'NULL handling'],
    sampleFollowUps: [
      'What is the difference between WHERE clause and ON clause in a LEFT JOIN?',
      'What is a Self Join and when is it used (e.g., employee manager hierarchy)?',
    ],
    commonMistakes: [
      'Applying a `WHERE` filter on the right table in a `LEFT JOIN`, inadvertently turning it into an `INNER JOIN`.',
    ],
  },
  {
    id: 'sql-acid-properties',
    category: 'SQL/MySQL',
    difficulty: 'Intermediate',
    question: 'What are the ACID properties in relational databases and Spring Boot transactions?',
    shortAnswer:
      'Atomicity (all-or-nothing), Consistency (rules valid), Isolation (concurrent safety), and Durability (permanent write).',
    detailedAnswer:
      '1. **Atomicity (All or Nothing)**: A transaction is treated as a single indivisible unit of work. If any step fails (e.g. debit succeeds but credit fails), the entire transaction is rolled back.\n' +
      '2. **Consistency (Valid State)**: Database transitions strictly from one valid state to another, satisfying all schema constraints, foreign keys, and unique checks.\n' +
      '3. **Isolation (Concurrency Control)**: Concurrent transactions execute independently without interfering with each other (Isolation levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable).\n' +
      '4. **Durability (Permanence)**: Once committed, data changes are written to disk / write-ahead log (WAL) and survive system crashes or power failures.',
    codeSnippet: {
      language: 'java',
      code: '// In Spring Boot (as in CloudBank project):\n@Transactional(isolation = Isolation.READ_COMMITTED, rollbackFor = Exception.class)\npublic void transferFunds(Long fromId, Long toId, BigDecimal amount) {\n    accountRepo.debit(fromId, amount);\n    accountRepo.credit(toId, amount);\n    // Automatic rollback if runtime exception occurs\n}',
    },
    keyConcepts: ['Atomicity', 'Consistency', 'Isolation', 'Durability', '@Transactional', 'Rollback'],
    sampleFollowUps: [
      'What are Dirty Read, Non-Repeatable Read, and Phantom Read in SQL?',
      'What is the default isolation level in MySQL InnoDB (Repeatable Read)?',
    ],
    commonMistakes: [
      'Thinking `@Transactional` rolls back on checked exceptions by default (Spring only rolls back on `RuntimeException` and `Error` unless `rollbackFor = Exception.class` is specified).',
    ],
  },
  {
    id: 'sql-database-indexing',
    category: 'SQL/MySQL',
    difficulty: 'Intermediate',
    question: 'What are Database Indexes in MySQL, and how do composite indexes optimize query latency?',
    shortAnswer:
      'Indexes use B-Tree data structures to locate records in O(log n) instead of full-table scans (O(n)). Composite indexes index multiple columns following the Leftmost Prefix Rule.',
    detailedAnswer:
      '**How Indexes Work**:\n' +
      '- MySQL InnoDB creates a **Clustered Index** on the Primary Key where table rows are stored physically.\n' +
      '- **Secondary Indexes (B-Tree)** store index column values and point to the Primary Key.\n\n' +
      '**Composite Indexing (as in HireHub)**:\n' +
      '- Creating an index on `(location, experience_years, status)` allows MySQL to resolve multi-column WHERE clauses instantly.\n' +
      '- **Leftmost Prefix Rule**: The query must filter on the leftmost column (`location`) for the composite index to be leveraged by the query optimizer.\n' +
      '- **Trade-off**: Indexes speed up `SELECT` reads significantly, but add slight overhead to `INSERT`, `UPDATE`, and `DELETE` writes.',
    codeSnippet: {
      language: 'sql',
      code: '-- Composite Index in MySQL:\nCREATE INDEX idx_job_search ON jobs (category, experience_level, status);\n\n-- Uses index efficiently (Leftmost Prefix):\nSELECT * FROM jobs WHERE category = \'Java\' AND status = \'ACTIVE\';',
    },
    keyConcepts: ['B-Tree Index', 'Clustered Index', 'Composite Index', 'Leftmost Prefix', 'Query Optimization'],
    sampleFollowUps: [
      'What is the EXPLAIN command in MySQL and what does `type: ALL` vs `type: ref` mean?',
      'What is a Covering Index?',
    ],
    commonMistakes: [
      'Adding indexes to every single column indiscriminately, hurting write performance.',
    ],
  },

  // ==========================================
  // 7. SPRING BOOT
  // ==========================================
  {
    id: 'spring-ioc-and-di',
    category: 'Spring Boot',
    difficulty: 'Beginner',
    question: 'What is Inversion of Control (IoC) and Dependency Injection (DI) in Spring Boot?',
    shortAnswer:
      'IoC transfers object creation control to the Spring IoC Container; DI is the design pattern where Spring injects dependencies via `@Autowired` or constructors.',
    detailedAnswer:
      '1. **Inversion of Control (IoC)**:\n' +
      '   - In traditional programming, classes instantiate their own dependencies (`new Service()`).\n' +
      '   - With IoC, the control of object lifecycle and creation is inverted and managed by the Spring Container (ApplicationContext).\n\n' +
      '2. **Dependency Injection (DI)**:\n' +
      '   - The practical implementation of IoC where Spring supplies required beans to a class.\n' +
      '   - **Types of DI**:\n' +
      '     1. *Constructor Injection* (Recommended for immutability and testability).\n' +
      '     2. *Setter Injection* (For optional dependencies).\n' +
      '     3. *Field Injection* (`@Autowired` on private field - discouraged in modern best practices).',
    codeSnippet: {
      language: 'java',
      code: '@Service\npublic class ApplicationService {\n    private final JobRepository jobRepository;\n\n    // Constructor Injection (Best Practice)\n    public ApplicationService(JobRepository jobRepository) {\n        this.jobRepository = jobRepository;\n    }\n}',
    },
    keyConcepts: ['IoC', 'Dependency Injection', 'Spring Container', 'Constructor Injection', 'ApplicationContext'],
    sampleFollowUps: [
      'Why is Constructor Injection preferred over Field Injection in Spring Boot?',
      'What is the difference between BeanFactory and ApplicationContext?',
    ],
    commonMistakes: [
      'Using `new` operator inside a Spring Service to instantiate another Service, bypassing Spring\'s proxy and `@Transactional` interceptors.',
    ],
  },
  {
    id: 'spring-stereotype-annotations',
    category: 'Spring Boot',
    difficulty: 'Beginner',
    question: 'What is the difference between `@Component`, `@Service`, `@Repository`, and `@Controller`?',
    shortAnswer:
      '`@Component` is the generic stereotype; `@Service` denotes business logic; `@Repository` encapsulates DAO persistence with exception translation; `@Controller` handles web MVC/REST requests.',
    detailedAnswer:
      'All four are **Stereotype Annotations** that tell Spring Component Scanning (`@ComponentScan`) to register the class as a Spring Bean:\n\n' +
      '1. **`@Component`**: The root stereotype annotation for any Spring-managed component.\n' +
      '2. **`@Service`**: Specialization of `@Component` indicating that the class holds business logic, transaction boundaries, and orchestration.\n' +
      '3. **`@Repository`**: Specialization of `@Component` for the Data Access Layer (DAO). Automatically catches low-level database exceptions (like JDBC/SQLException) and translates them into Spring\'s unchecked `DataAccessException` hierarchy.\n' +
      '4. **`@Controller` / `@RestController`**: Handles incoming HTTP requests and returns Views (`@Controller`) or JSON response bodies (`@RestController` = `@Controller` + `@ResponseBody`).',
    codeSnippet: {
      language: 'java',
      code: '@RestController\n@RequestMapping("/api/v1/jobs")\npublic class JobController {\n    @Autowired\n    private JobService jobService; // Controller -> Service -> Repository\n}',
    },
    keyConcepts: ['@Component', '@Service', '@Repository', '@RestController', 'Component Scanning', 'DAO Translation'],
    sampleFollowUps: [
      'What is the difference between @Controller and @RestController?',
      'How does @Repository enable automatic persistence exception translation?',
    ],
    commonMistakes: [
      'Annotating a REST controller with `@Controller` and forgetting `@ResponseBody`, resulting in 404 view resolution errors.',
    ],
  },
  {
    id: 'spring-boot-auto-configuration',
    category: 'Spring Boot',
    difficulty: 'Intermediate',
    question: 'What is Spring Boot Auto-configuration, and what does `@SpringBootApplication` do?',
    shortAnswer:
      '`@SpringBootApplication` combines `@Configuration`, `@EnableAutoConfiguration`, and `@ComponentScan` to automatically configure Spring beans based on classpath starter dependencies.',
    detailedAnswer:
      '`@SpringBootApplication` is a composite annotation that encapsulates three core annotations:\n\n' +
      '1. **`@Configuration`**: Tags the class as a source of bean definitions for the application context.\n' +
      '2. **`@EnableAutoConfiguration`**: Tells Spring Boot to automatically guess and configure beans (like DataSource, DispatcherServlet, Tomcat, Jackson JSON mapper) based on the starter JARs present on the classpath (e.g. `spring-boot-starter-web`, `mysql-connector-j`).\n' +
      '3. **`@ComponentScan`**: Automatically scans the current package and sub-packages for `@Component`, `@Service`, `@Repository`, and `@RestController` classes to register them as beans.',
    codeSnippet: {
      language: 'java',
      code: '@SpringBootApplication\npublic class HireHubApplication {\n    public static void main(String[] args) {\n        SpringApplication.run(HireHubApplication.class, args);\n    }\n}',
    },
    keyConcepts: ['@SpringBootApplication', '@EnableAutoConfiguration', '@ComponentScan', 'Starter POMs', 'Embedded Tomcat'],
    sampleFollowUps: [
      'How does Spring Boot determine which auto-configuration to apply using @ConditionalOnClass and @ConditionalOnMissingBean?',
      'How do you exclude a specific auto-configuration class?',
    ],
    commonMistakes: [
      'Placing the `@SpringBootApplication` class in a sub-package, causing `@ComponentScan` to miss sister or parent packages.',
    ],
  },

  // ==========================================
  // 8. REST APIS & ARCHITECTURE
  // ==========================================
  {
    id: 'rest-http-methods-idempotency',
    category: 'REST APIs',
    difficulty: 'Beginner',
    question: 'What are the main HTTP Methods in REST APIs, and which ones are idempotent?',
    shortAnswer:
      'GET (read, idempotent), POST (create, non-idempotent), PUT (replace, idempotent), PATCH (partial update, non-idempotent), DELETE (remove, idempotent).',
    detailedAnswer:
      '**Idempotency** means making multiple identical requests has the exact same side effect on server state as making a single request.\n\n' +
      '| Method | Action | Idempotent? | Safe (Read-only)? |\n' +
      '| :--- | :--- | :--- | :--- |\n' +
      '| **GET** | Retrieve resource | **Yes** | **Yes** |\n' +
      '| **POST** | Create new resource | **No** (creates duplicate entries) | **No** |\n' +
      '| **PUT** | Replace/create full resource at URI | **Yes** (same final state) | **No** |\n' +
      '| **PATCH** | Partial update of fields | **No / Depends** | **No** |\n' +
      '| **DELETE** | Remove resource by ID | **Yes** (item is gone after first delete) | **No** |',
    codeSnippet: {
      language: 'java',
      code: '@GetMapping("/{id}")     // Idempotent & Safe\n@PostMapping             // Non-idempotent\n@PutMapping("/{id}")     // Idempotent (Full replace)\n@PatchMapping("/{id}")   // Partial update\n@DeleteMapping("/{id}")  // Idempotent',
    },
    keyConcepts: ['HTTP Methods', 'Idempotency', 'Safe Methods', 'GET vs POST', 'PUT vs PATCH'],
    sampleFollowUps: [
      'What HTTP status code should be returned when a resource is successfully created via POST (201 Created)?',
      'What is the difference between 401 Unauthorized and 403 Forbidden?',
    ],
    commonMistakes: [
      'Using GET requests to perform database mutations or deletes, violating REST safety principles.',
    ],
  },
  {
    id: 'rest-dto-pattern-exception-handling',
    category: 'REST APIs',
    difficulty: 'Intermediate',
    question: 'Why is the DTO (Data Transfer Object) pattern used, and how do you handle exceptions in REST controllers?',
    shortAnswer:
      'DTOs decouple external API contract from internal database schema, hide sensitive columns, and validate inputs; `@ControllerAdvice` provides centralized global exception handling.',
    detailedAnswer:
      '1. **Why DTO Pattern (as implemented in HireHub)**:\n' +
      '   - Prevents exposing database entity models (passwords, internal IDs, audit timestamps).\n' +
      '   - Eliminates circular serialization reference issues with JPA `@OneToMany` and `@ManyToOne`.\n' +
      '   - Enables clean input validation using `@Valid`, `@NotNull`, `@Email`, and `@Size` annotations.\n\n' +
      '2. **Global Exception Handling**:\n' +
      '   - Annotate a class with `@RestControllerAdvice`.\n' +
      '   - Create methods with `@ExceptionHandler(CustomException.class)` that return a standardized `ResponseEntity<ApiError>` with timestamp, HTTP status, and error message.',
    codeSnippet: {
      language: 'java',
      code: '@RestControllerAdvice\npublic class GlobalExceptionHandler {\n    @ExceptionHandler(ResourceNotFoundException.class)\n    public ResponseEntity<ApiErrorResponse> handleNotFound(ResourceNotFoundException ex) {\n        ApiErrorResponse err = new ApiErrorResponse(HttpStatus.NOT_FOUND.value(), ex.getMessage());\n        return new ResponseEntity<>(err, HttpStatus.NOT_FOUND);\n    }\n}',
    },
    keyConcepts: ['DTO Pattern', '@RestControllerAdvice', '@ExceptionHandler', 'Data Decoupling', 'Bean Validation'],
    sampleFollowUps: [
      'How does stateless JWT authentication work with Spring Security filters?',
      'How do you implement pagination and sorting in Spring Data JPA REST endpoints?',
    ],
    commonMistakes: [
      'Returning raw internal stack traces directly to the API consumer in 500 error responses.',
    ],
  },

  // ==========================================
  // 9. HR & PLACEMENT INTERVIEW
  // ==========================================
  {
    id: 'hr-tell-me-about-yourself',
    category: 'HR Interview',
    difficulty: 'Beginner',
    question: '"Tell me about yourself" — How should a Java Backend Developer candidate structure their answer?',
    shortAnswer:
      'Use the Present-Past-Future framework: State current education and backend focus, highlight key projects like HireHub + DSA practice, and state enthusiasm for the company.',
    detailedAnswer:
      '**Recommended 90-Second Structure**:\n' +
      '1. **Present**: "Hello, I am Poovarasan M, a final-year B.E. Computer Science and Engineering student. My primary technical focus is Java Backend Development, building RESTful microservices, and relational database engineering with MySQL."\n' +
      '2. **Past & Projects**: "During my academics, I built **HireHub**, a full-stack Job Portal powered by Spring Boot, Spring Security JWT, and MySQL with composite indexing that cut query latency by 65%. I have also solved **280+ DSA problems** on LeetCode and GeeksforGeeks to build solid algorithmic foundations."\n' +
      '3. **Future**: "I am eager to join your engineering team as an entry-level Java Backend Developer to build scalable, high-availability software systems and continuously learn from experienced engineers."',
    keyConcepts: ['Present-Past-Future', 'Self Introduction', 'Project Highlights', 'Confidence', 'Clarity'],
    sampleFollowUps: [
      'What are your top 3 technical strengths?',
      'What is an area of technical growth you are currently working on?',
    ],
    commonMistakes: [
      'Reciting your entire resume line-by-line or spending too much time on high school details instead of technical passion and engineering contributions.',
    ],
  },
  {
    id: 'hr-technical-challenge-hirehub',
    category: 'HR Interview',
    difficulty: 'Intermediate',
    question: '"Describe a challenging technical problem you encountered in your HireHub project and how you solved it."',
    shortAnswer:
      'Use the STAR format: Explain the query latency bottleneck in job searches, how you analyzed it with EXPLAIN plans, implemented composite indexing in MySQL, and reduced search response time.',
    detailedAnswer:
      '**STAR Technique Answer**:\n' +
      '- **Situation**: In my HireHub Job Portal, when filtering jobs across category, location, and recruiter status simultaneously, multi-table queries were causing full table scans.\n' +
      '- **Task**: I needed to optimize query response times and eliminate N+1 query overhead in the Spring Data JPA repository layer.\n' +
      '- **Action**: I used MySQL `EXPLAIN` to inspect query execution plans and created a composite B-Tree index on `(category, location, status)`. In the JPA repository, I replaced default lazy loading with `@EntityGraph` and JPQL join fetching to eliminate N+1 select cascades.\n' +
      '- **Result**: Search query latency dropped by 65% with sub-25ms response times, and server throughput improved under concurrent Postman load tests.',
    keyConcepts: ['STAR Method', 'Problem Solving', 'MySQL Indexing', 'N+1 Problem', 'Measurable Results'],
    sampleFollowUps: [
      'How did you test and verify that your optimization actually improved performance?',
      'What would you do differently if the database grew to millions of records (Sharding, Caching)?',
    ],
    commonMistakes: [
      'Blaming external tools or teammates instead of explaining your thought process and technical diagnosis.',
    ],
  },
  {
    id: 'hr-why-java-backend',
    category: 'HR Interview',
    difficulty: 'Beginner',
    question: '"Why are you passionate about Java Backend Development over frontend or other domains?"',
    shortAnswer:
      'Focus on your interest in business logic, data structures, ACID transaction consistency, API design, scalability, and Java\'s mature enterprise ecosystem.',
    detailedAnswer:
      '"I am drawn to Java Backend Development because I love solving core engineering problems behind the scenes—designing robust data models, guaranteeing ACID transaction safety, optimizing RESTful APIs, and building reliable systems that scale.\n\n' +
      'Java in particular offers strong type safety, mature multithreading, rich collections, and the industry-standard Spring Boot framework. Seeing an API endpoint reliably process thousands of requests with zero data corruption gives me genuine engineering satisfaction."',
    keyConcepts: ['Backend Passion', 'Type Safety', 'Enterprise Systems', 'Scalability', 'Career Motivation'],
    sampleFollowUps: [
      'Where do you see yourself in 3 years as a Java Engineer?',
      'What new Java or cloud technologies are you currently exploring (Docker, Microservices, AWS)?',
    ],
    commonMistakes: [
      'Saying "I chose backend because I dislike CSS" (express positive motivation for backend architecture rather than avoidance of frontend).',
    ],
  },

  // ==========================================
  // ADVANCED DIFFICULTY DEEP-DIVES
  // ==========================================
  {
    id: 'java-memory-model-volatile-threadlocal',
    category: 'Core Java',
    difficulty: 'Advanced',
    question: 'Explain the Java Memory Model (JMM), the happens-before relationship, volatile keyword, and ThreadLocal memory leaks.',
    shortAnswer:
      'JMM defines multithreaded memory visibility; volatile guarantees visibility and prevents instruction reordering; ThreadLocal provides thread-isolated state but requires .remove() in thread pools to avoid severe memory leaks.',
    detailedAnswer:
      '1. **Java Memory Model & `volatile`**:\n' +
      '   - Modern CPUs store variables in L1/L2 hardware caches. When multiple threads access shared variables, writes from one thread may not be immediately visible to others.\n' +
      '   - Marking a field `volatile` guarantees **Visibility** (all reads/writes go directly to main RAM) and establishes a **Happens-Before relationship** preventing CPU instruction reordering.\n' +
      '   - `volatile` does NOT guarantee atomicity for compound operations (like `count++`, which requires `AtomicInteger` or synchronized blocks).\n\n' +
      '2. **`ThreadLocal` Working & Memory Leak Hazard**:\n' +
      '   - `ThreadLocal` creates isolated variable instances per thread (commonly used for Spring Security context and User Tenant IDs).\n' +
      '   - In web servers like Tomcat with **Thread Pools**, worker threads are reused across HTTP requests. If `ThreadLocal.remove()` is not called inside a `finally` block or filter, old objects remain referenced in the thread\'s map forever, causing memory leaks and `OutOfMemoryError`.',
    codeSnippet: {
      language: 'java',
      code: 'public class UserContextHolder {\n    private static final ThreadLocal<String> CURRENT_USER = new ThreadLocal<>();\n    \n    public static void set(String userId) { CURRENT_USER.set(userId); }\n    public static String get() { return CURRENT_USER.get(); }\n    public static void clear() { CURRENT_USER.remove(); } // Must be invoked in finally block!\n}',
    },
    keyConcepts: ['Java Memory Model', 'volatile', 'Happens-Before', 'ThreadLocal', 'Thread Pool Leak Prevention'],
    sampleFollowUps: [
      'What is the difference between volatile and synchronized in Java?',
      'How does AtomicInteger achieve atomic increment without synchronized locks using CAS?',
    ],
    commonMistakes: [
      'Assuming volatile makes `count++` thread-safe (`count++` is 3 operations: read, modify, write).',
    ],
  },
  {
    id: 'coll-concurrenthashmap-advanced',
    category: 'Collections',
    difficulty: 'Advanced',
    question: 'How does ConcurrentHashMap achieve high-throughput thread safety in Java 8+, and how does it compare to Collections.synchronizedMap and Hashtable?',
    shortAnswer:
      'ConcurrentHashMap uses CAS (Compare-And-Swap) for empty bucket insertion and synchronized locking on the individual bucket head node, allowing fine-grained concurrent reads and writes without locking the entire map.',
    detailedAnswer:
      '1. **No Table-Wide Locking**:\n' +
      '   - Unlike `Hashtable` or `Collections.synchronizedMap` (which lock the entire map with a single monitor lock for every read/write), `ConcurrentHashMap` uses granular bucket-level locking.\n\n' +
      '2. **Java 8 Internal Mechanics**:\n' +
      '   - **CAS (Compare-And-Swap)**: If a bucket is empty (`table[i] == null`), a new node is inserted lock-free using `casTabAt()`.\n' +
      '   - **Synchronized Head Node**: If a collision occurs, it synchronizes ONLY on the first node (`synchronized (f)`) of that specific bucket, leaving all other buckets open for concurrent access.\n' +
      '   - **Treeification**: Once a bucket reaches 8 nodes, it converts to a Red-Black Tree (`TreeBin`) for O(log n) performance.\n\n' +
      '3. **Lock-Free Reads**: `get()` operations are non-blocking because node `val` and `next` references are marked `volatile`.',
    codeSnippet: {
      language: 'java',
      code: 'ConcurrentHashMap<String, Integer> cache = new ConcurrentHashMap<>();\n// Thread-safe atomic compute (no manual synchronized block needed):\ncache.computeIfAbsent("user:101", key -> fetchFromDatabase(key));',
    },
    keyConcepts: ['ConcurrentHashMap', 'CAS (Compare-And-Swap)', 'Bucket-level Locking', 'volatile visibility', 'computeIfAbsent'],
    sampleFollowUps: [
      'Does ConcurrentHashMap allow null keys or null values? (No, throws NullPointerException)',
      'What is the difference between ConcurrentHashMap and CopyOnWriteArrayList?',
    ],
    commonMistakes: [
      'Assuming ConcurrentHashMap locks segments like in Java 7 (Java 8 removed segments and uses node locks + CAS).',
    ],
  },
  {
    id: 'spring-transactional-propagation-pitfalls',
    category: 'Spring Boot',
    difficulty: 'Advanced',
    question: 'Explain @Transactional propagation types (REQUIRED vs REQUIRES_NEW), isolation levels, and why self-invocation bypasses transactions.',
    shortAnswer:
      '@Transactional relies on Spring AOP dynamic proxies; calling an annotated method from within the same class bypasses the proxy and silently skips transaction boundaries.',
    detailedAnswer:
      '1. **Key Propagation Behaviors**:\n' +
      '   - `REQUIRED` (Default): Joins current active transaction if one exists; creates a new physical transaction if none exists.\n' +
      '   - `REQUIRES_NEW`: Suspends any existing transaction and creates a brand-new, independent physical transaction with its own commit/rollback lifecycle.\n' +
      '   - `SUPPORTS`: Executes non-transactionally if no transaction exists; joins if active.\n' +
      '   - `MANDATORY`: Demands an active transaction, throwing `IllegalTransactionStateException` if none exists.\n\n' +
      '2. **The Self-Invocation Trap (Proxy Bypass)**:\n' +
      '   - Spring creates a CGLIB/JDK dynamic proxy wrapping your `@Service` bean.\n' +
      '   - When `classA.method1()` calls `this.method2()` (where `method2` has `@Transactional(propagation = Propagation.REQUIRES_NEW)`), the call is a direct internal `this` reference on the target instance—bypassing the proxy interceptor entirely. The transaction annotation is ignored.\n' +
      '   - **Solution**: Inject the service into itself or extract the transactional logic into a separate `@Service` bean.\n\n' +
      '3. **Rollback Semantics**: By default, Spring only rolls back on unchecked exceptions (`RuntimeException` and `Error`). To roll back on checked exceptions, declare `@Transactional(rollbackFor = Exception.class)`.',
    codeSnippet: {
      language: 'java',
      code: '@Service\npublic class PaymentService {\n    // Bypasses proxy if called via this.processAudit() from inside PaymentService!\n    @Transactional(propagation = Propagation.REQUIRES_NEW, rollbackFor = Exception.class)\n    public void processAuditLog(String action) {\n        auditRepo.save(new AuditLog(action));\n    }\n}',
    },
    keyConcepts: ['@Transactional', 'Propagation.REQUIRED', 'Propagation.REQUIRES_NEW', 'Spring AOP Proxy Bypass', 'rollbackFor'],
    sampleFollowUps: [
      'How does AspectJ compile-time weaving differ from Spring AOP runtime proxies?',
      'What happens when a child REQUIRES_NEW transaction throws an exception back to the parent REQUIRED transaction?',
    ],
    commonMistakes: [
      'Calling a `@Transactional` method internally from the same class and wondering why the transaction or rollback does not trigger.',
    ],
  },
  {
    id: 'sql-isolation-levels-mvcc-phantom-reads',
    category: 'SQL/MySQL',
    difficulty: 'Advanced',
    question: 'Explain MySQL InnoDB Transaction Isolation Levels and how MVCC and Next-Key Locks prevent Phantom Reads.',
    shortAnswer:
      'MySQL provides Read Uncommitted, Read Committed, Repeatable Read (default), and Serializable. InnoDB uses MVCC with undo logs for snapshot reads and Next-Key Locks for locking reads to prevent phantom rows.',
    detailedAnswer:
      '1. **Concurrency Anomalies & Isolation Levels**:\n' +
      '   - **Read Uncommitted**: Suffers from Dirty Reads (reading uncommitted changes of another txn).\n' +
      '   - **Read Committed**: Eliminates dirty reads using consistent read views at every SELECT; suffers from Non-Repeatable Reads.\n' +
      '   - **Repeatable Read (MySQL Default)**: Eliminates non-repeatable reads; a transaction sees the same data snapshot created on its first read.\n' +
      '   - **Serializable**: Strictest isolation; acquires shared locks on all reads.\n\n' +
      '2. **How InnoDB Prevents Phantom Reads in Repeatable Read**:\n' +
      '   - **MVCC (Multi-Version Concurrency Control)**: Non-locking `SELECT` statements read historical row versions from the **Undo Log** without acquiring locks, guaranteeing consistent snapshots.\n' +
      '   - **Next-Key Locks (Gap Lock + Record Lock)**: For locking queries (`SELECT ... FOR UPDATE` or `UPDATE`), InnoDB locks both the index records and the gaps between them, preventing other transactions from inserting new rows in the evaluated range.',
    codeSnippet: {
      language: 'sql',
      code: '-- Check isolation level in MySQL 8+:\nSELECT @@transaction_isolation;\n\n-- Locking range query that sets Next-Key locks in InnoDB:\nSELECT * FROM jobs WHERE salary_min > 50000 FOR UPDATE;',
    },
    keyConcepts: ['MVCC', 'Next-Key Lock', 'Gap Lock', 'Repeatable Read', 'Phantom Read', 'Undo Log'],
    sampleFollowUps: [
      'What is the difference between an optimistic lock (version column) and a pessimistic lock (SELECT FOR UPDATE) in Spring Data JPA?',
      'What is a Deadlock in MySQL and how does InnoDB detect and resolve it?',
    ],
    commonMistakes: [
      'Assuming plain `SELECT` acquires database row locks in MySQL (InnoDB uses lock-free MVCC snapshot reads).',
    ],
  },
  {
    id: 'dsa-lru-cache-design',
    category: 'DSA',
    difficulty: 'Advanced',
    question: 'How do you design an LRU (Least Recently Used) Cache with O(1) get() and put() operations in Java?',
    shortAnswer:
      'Combine a HashMap (storing key to Node pointers for O(1) lookup) with a Doubly Linked List (maintaining access order with dummy head and tail for O(1) removal and insertion).',
    detailedAnswer:
      '**Data Structure Choice**:\n' +
      '1. **HashMap<K, Node>**: Maps keys to Doubly Linked List Node pointers for **O(1) time complexity** lookup.\n' +
      '2. **Custom Doubly Linked List**: Keeps nodes sorted by recency of access:\n' +
      '   - Most Recently Used (MRU) node placed right after `head`.\n' +
      '   - Least Recently Used (LRU) node placed right before `tail`.\n' +
      '   - Adding to head: **O(1)**.\n' +
      '   - Deleting any node given pointer: **O(1)**.\n\n' +
      '**Operations**:\n' +
      '- **`get(key)`**: If key is not in map, return -1. Otherwise, retrieve node, move it to the front (MRU), and return value.\n' +
      '- **`put(key, value)`**: If key exists, update value and move node to head. If key is new, add node to head; if capacity is exceeded, evict `tail.prev` node from both DLL and HashMap.',
    codeSnippet: {
      language: 'java',
      code: 'class LRUCache {\n    class Node { int key, val; Node prev, next; Node(int k, int v) { key = k; val = v; } }\n    private final Map<Integer, Node> map = new HashMap<>();\n    private final int capacity;\n    private final Node head = new Node(0, 0), tail = new Node(0, 0);\n\n    public LRUCache(int cap) {\n        this.capacity = cap;\n        head.next = tail; tail.prev = head;\n    }\n    // O(1) get and put with helper methods addToHead(node) and removeNode(node)\n}',
    },
    keyConcepts: ['LRU Cache', 'HashMap + Doubly Linked List', 'O(1) Access', 'Cache Eviction', 'Dummy Head/Tail'],
    sampleFollowUps: [
      'How does Java\'s built-in LinkedHashMap implement LRU eviction using removeEldestEntry()?',
      'How do you make the LRU Cache thread-safe for high-concurrency backend services?',
    ],
    commonMistakes: [
      'Using a singly linked list where deleting an arbitrary node requires O(n) traversal to find the predecessor.',
    ],
  },
];
