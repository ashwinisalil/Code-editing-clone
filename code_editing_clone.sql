-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 23, 2026 at 07:51 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `code editing clone`
--

-- --------------------------------------------------------

--
-- Table structure for table `badges`
--

CREATE TABLE `badges` (
  `id` int(11) NOT NULL,
  `badge_name` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `icon` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `daily_challenges`
--

CREATE TABLE `daily_challenges` (
  `id` int(11) NOT NULL,
  `question_id` int(11) NOT NULL,
  `challenge_date` date NOT NULL,
  `reward_xp` int(11) DEFAULT 0,
  `reward_coins` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `feedback`
--

CREATE TABLE `feedback` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `rating` int(11) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `languages`
--

CREATE TABLE `languages` (
  `id` int(11) NOT NULL,
  `language_name` varchar(50) DEFAULT NULL,
  `icon` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `leaderboard`
--

CREATE TABLE `leaderboard` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `rank_no` int(11) DEFAULT NULL,
  `total_xp` int(11) DEFAULT NULL,
  `total_coins` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `levels`
--

CREATE TABLE `levels` (
  `id` int(11) NOT NULL,
  `language_id` int(11) DEFAULT NULL,
  `level_name` varchar(50) DEFAULT NULL,
  `difficulty` enum('Easy','Medium','Hard') DEFAULT NULL,
  `total_questions` int(11) DEFAULT NULL,
  `reward_coins` int(11) DEFAULT NULL,
  `reward_xp` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `status` enum('Read','Unread') DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `questions`
--

CREATE TABLE `questions` (
  `id` int(11) NOT NULL,
  `title` varchar(50) NOT NULL,
  `description` text NOT NULL,
  `buggy_code` longtext NOT NULL,
  `correct_code` longtext NOT NULL,
  `hint1` text NOT NULL,
  `hint2` text NOT NULL,
  `hint3` text NOT NULL,
  `language_id` int(11) NOT NULL,
  `level_id` int(11) NOT NULL,
  `explanation` text NOT NULL,
  `reward_xp` int(11) NOT NULL,
  `reward_coins` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `questions`
--

INSERT INTO `questions` (`id`, `title`, `description`, `buggy_code`, `correct_code`, `hint1`, `hint2`, `hint3`, `language_id`, `level_id`, `explanation`, `reward_xp`, `reward_coins`) VALUES
(0, 'Input Error in scanf', 'The program is supposed to read an integer from user input, but it crashes. Find and fix the error in the scanf function.', '#include <stdio.h>\n\nint main() {\n    int number;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", number);\n    printf(\"You entered: %d\\n\", number);\n    return 0;\n}', '#include <stdio.h>\n\nint main() {\n    int number;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &number);\n    printf(\"You entered: %d\\n\", number);\n    return 0;\n}', 'Check line 6. The scanf function requires the memory address of the variable to store the value.', 'Look at the arguments of scanf. It should be passing a pointer.', 'Add the address-of operator & before number in the scanf call.', 0, 0, '', 0, 0),
(0, 'Pointer Assignment Bug', 'We want the pointer `ptr` to point to the variable `value` and print its contents, but it is causing a compilation error. Fix the pointer assignment.', '#include <stdio.h>\n\nint main() {\n    int value = 42;\n    int *ptr = value;\n    printf(\"Value is %d\\n\", *ptr);\n    return 0;\n}', '#include <stdio.h>\n\nint main() {\n    int value = 42;\n    int *ptr = &value;\n    printf(\"Value is %d\\n\", *ptr);\n    return 0;\n}', 'Check line 5. You are assigning an integer value (42) directly to an integer pointer.', 'An integer pointer should store the address of an integer variable, not its value.', 'Use the address-of operator & before value: int *ptr = &value;', 0, 0, '', 0, 0),
(0, 'Array Index Out of Bounds', 'This program fills an array of size 5 with numbers, but it accesses an out-of-bounds index, causing undefined behavior. Fix the loop condition.', '#include <stdio.h>\n\nint main() {\n    int arr[5];\n    for (int i = 0; i <= 5; i++) {\n        arr[i] = i * 10;\n        printf(\"Index %d: %d\\n\", i, arr[i]);\n    }\n    return 0;\n}', '#include <stdio.h>\n\nint main() {\n    int arr[5];\n    for (int i = 0; i < 5; i++) {\n        arr[i] = i * 10;\n        printf(\"Index %d: %d\\n\", i, arr[i]);\n    }\n    return 0;\n}', 'Check the loop condition in line 5.', 'An array of size 5 has valid indices from 0 to 4. What happens when i is 5?', 'Change the condition i <= 5 to i < 5 to prevent out of bounds access.', 0, 0, '', 0, 0),
(0, 'Missing Statement Terminator', 'A basic Hello World program fails to compile. Locate the syntax error and fix it.', '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello World\"\n    return 0;\n}', '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello World\";\n    return 0;\n}', 'Look closely at line 5.', 'Every statement in C++ must end with a specific character.', 'Add a semicolon (;) at the end of the cout statement.', 0, 0, '', 0, 0),
(0, 'Missing Class Semicolon', 'A developer created a Rectangle class but the code is showing compiler errors. Find the missing character in the class definition.', '#include <iostream>\nusing namespace std;\n\nclass Rectangle {\n    int width, height;\n}\n\nint main() {\n    Rectangle r;\n    return 0;\n}', '#include <iostream>\nusing namespace std;\n\nclass Rectangle {\n    int width, height;\n};\n\nint main() {\n    Rectangle r;\n    return 0;\n}', 'Look at the class declaration (lines 4-6).', 'In C++, class declarations must end with a semicolon after the closing brace.', 'Add a semicolon (;) immediately after the closing brace of the Rectangle class definition.', 0, 0, '', 0, 0),
(0, 'Incorrect Array Deallocation', 'This code dynamically allocates an integer array of size 10, but fails to free it correctly, causing a potential memory leak. Correct the deallocation statement.', '#include <iostream>\n\nint main() {\n    int* arr = new int[10];\n    arr[0] = 5;\n    delete arr;\n    return 0;\n}', '#include <iostream>\n\nint main() {\n    int* arr = new int[10];\n    arr[0] = 5;\n    delete[] arr;\n    return 0;\n}', 'Check line 6. How is the array created versus how is it deleted?', 'When using new[] for allocation, standard delete is incorrect.', 'Change delete arr; to delete[] arr; to correctly deallocate the array memory.', 0, 0, '', 0, 0),
(0, 'String Equality Comparison', 'This program should print \"Matched\" when the strings contain the same text, but it does not output anything due to incorrect comparison. Fix the comparison.', 'public class Main {\n    public static void main(String[] args) {\n        String s1 = \"hello\";\n        String s2 = new String(\"hello\");\n        if (s1 == s2) {\n            System.out.println(\"Matched\");\n        }\n    }\n}', 'public class Main {\n    public static void main(String[] args) {\n        String s1 = \"hello\";\n        String s2 = new String(\"hello\");\n        if (s1.equals(s2)) {\n            System.out.println(\"Matched\");\n        }\n    }\n}', 'Check line 5. The == operator checks reference equality, not content equality.', 'Objects like Strings should be compared using their built-in comparison method.', 'Use s1.equals(s2) instead of s1 == s2.', 0, 0, '', 0, 0),
(0, 'Missing Keyword in Instantiation', 'The program is trying to instantiate a Point object, but it causes a compilation error. Fix the statement.', 'class Point {\n    int x, y;\n    Point(int x, int y) {\n        this.x = x;\n        this.y = y;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Point p = Point(10, 20);\n        System.out.println(p.x);\n    }\n}', 'class Point {\n    int x, y;\n    Point(int x, int y) {\n        this.x = x;\n        this.y = y;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Point p = new Point(10, 20);\n        System.out.println(p.x);\n    }\n}', 'Check line 11. Point(10, 20) looks like a function call.', 'In Java, creating a new class instance requires a specific keyword before the constructor.', 'Add the new keyword: Point p = new Point(10, 20);', 0, 0, '', 0, 0),
(0, 'Weaker Access Privileges Bug', 'This program implements an interface but throws a compilation error regarding access privileges. Fix the access modifier in the implementing class.', 'interface Printable {\n    void printMessage();\n}\n\npublic class Main implements Printable {\n    void printMessage() {\n        System.out.println(\"Printing...\");\n    }\n\n    public static void main(String[] args) {\n        Main m = new Main();\n        m.printMessage();\n    }\n}', 'interface Printable {\n    void printMessage();\n}\n\npublic class Main implements Printable {\n    public void printMessage() {\n        System.out.println(\"Printing...\");\n    }\n\n    public static void main(String[] args) {\n        Main m = new Main();\n        m.printMessage();\n    }\n}', 'Look at line 6. Interface methods are implicitly public.', 'When implementing an interface method, you cannot reduce its visibility (it is default packages-private in your code, which is weaker than public).', 'Add the public keyword before void printMessage() on line 6.', 0, 0, '', 0, 0),
(0, 'Missing Function Colon', 'This simple Python function throws a SyntaxError. Identify and resolve the issue.', 'def greet(name)\n    return \"Hello, \" + name\n\nprint(greet(\"Alice\"))', 'def greet(name):\n    return \"Hello, \" + name\n\nprint(greet(\"Alice\"))', 'Look at the function definition on line 1.', 'In Python, function headers, loops, and conditions must end with a specific punctuation mark.', 'Add a colon (:) at the end of def greet(name).', 0, 0, '', 0, 0),
(0, 'Missing self Parameter', 'The program crashes when calling `greet()` on a `Person` object. Fix the class method definition.', 'class Person:\n    def __init__(self, name):\n        self.name = name\n    def greet():\n        return \"Hello \" + self.name\n\np = Person(\"Bob\")\nprint(p.greet())', 'class Person:\n    def __init__(self, name):\n        self.name = name\n    def greet(self):\n        return \"Hello \" + self.name\n\np = Person(\"Bob\")\nprint(p.greet())', 'Look at line 4. Method definitions inside Python classes must accept a reference to the instance as their first argument.', 'Even if a method takes no user arguments, it needs the instance parameter (usually named self).', 'Change def greet(): to def greet(self): on line 4.', 0, 0, '', 0, 0),
(0, 'Mutable Default Argument', 'This function appends an item to a list. However, successive calls to the function accumulate items instead of starting with a fresh list. Correct the default argument behavior.', 'def append_item(val, my_list=[]):\n    my_list.append(val)\n    return my_list\n\nprint(append_item(1))\nprint(append_item(2))', 'def append_item(val, my_list=None):\n    if my_list is None:\n        my_list = []\n    my_list.append(val)\n    return my_list\n\nprint(append_item(1))\nprint(append_item(2))', 'Look at line 1. Python evaluates default arguments once at definition time, not runtime.', 'Using a mutable type like a list ([]) as a default argument shares the same list across all calls.', 'Set the default value to None, and check inside the function if my_list is None to initialize it as my_list = [].', 0, 0, '', 0, 0),
(0, 'Unclosed Parenthesis', 'A basic output statement fails to execute. Find the missing symbol.', 'function sayHello() {\n    return \"Hello\";\n}\nconsole.log(sayHello();', 'function sayHello() {\n    return \"Hello\";\n}\nconsole.log(sayHello());', 'Look at line 4 where console.log is called.', 'Check if all opening parentheses have matching closing parentheses.', 'Add a closing parenthesis ) to balance the console.log call: console.log(sayHello());', 0, 0, '', 0, 0),
(0, 'Constant Reassignment', 'The program crashes because it is attempting to reassign a constant variable. Fix the declaration so the variable can be reassigned.', 'const score = 10;\nscore = 20;\nconsole.log(\"Score is: \" + score);', 'let score = 10;\nscore = 20;\nconsole.log(\"Score is: \" + score);', 'Check line 1. Variables declared with const cannot be reassigned.', 'If a variable needs to be reassigned, you should declare it with block-scope reassignment keyword.', 'Replace const with let on line 1.', 0, 0, '', 0, 0),
(0, 'Loop Closure and var Scope', 'This program is intended to print numbers 0, 1, and 2 with a delay, but instead prints 3, 3, 3 due to block scoping issues. Fix the declaration inside the loop.', 'for (var i = 0; i < 3; i++) {\n    setTimeout(function() {\n        console.log(i);\n    }, 100);\n}', 'for (let i = 0; i < 3; i++) {\n    setTimeout(function() {\n        console.log(i);\n    }, 100);\n}', 'Check the variable declaration var i inside the loop header (line 1).', 'var has function scope, meaning i is shared across all asynchronous setTimeout callbacks. You need block scope.', 'Change var i = 0; to let i = 0; inside the loop statement.', 0, 0, '', 0, 0);

-- --------------------------------------------------------

--
-- Table structure for table `rewards`
--

CREATE TABLE `rewards` (
  `id` int(11) NOT NULL,
  `title` varchar(100) DEFAULT NULL,
  `coins` int(11) DEFAULT NULL,
  `xp` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `submissions`
--

CREATE TABLE `submissions` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `question_id` int(11) NOT NULL,
  `submitted_code` longtext NOT NULL,
  `status` varchar(20) NOT NULL,
  `marks` int(11) NOT NULL,
  `submitted_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `submissions`
--

INSERT INTO `submissions` (`id`, `user_id`, `question_id`, `submitted_code`, `status`, `marks`, `submitted_at`) VALUES
(0, 1, 0, '#include <stdio.h>\r\n\r\nint main() {\r\n    int number;\r\n    printf(\"Enter a number: \");\r\n    scanf(\"%d\", number);\r\n    printf(\"You entered: %d\\n\", number);\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <stdio.h>\r\nint main() {\r\n    int number;\r\n    printf(\"Enter a number: \");\r\n    scanf(\"%d\", number);\r\n    printf(\"You entered: %d\\n\", number);\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include<stdio.h>\r\nint main() \r\n{\r\n    int number;\r\n    printf(\"Enter a number: \");\r\n    scanf(\"%d\", number);\r\n    printf(\"You entered: %d\\n\", number);\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include<iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    cout << \"Hello World\";\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <stdio.h>\r\n\r\nint main() {\r\n    int number;\r\n    printf(\"Enter a number: \");\r\n    scanf(\"%d\", &number);\r\n    printf(\"You entered: %d\\n\", number);\r\n    return 0;\r\n}', 'Correct', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <stdio.h>\r\n\r\nint main() {\r\n    int number;\r\n    printf(\"Enter a number: \");\r\n    scanf(\"%d\", &number);\r\n    printf(\"You entered: %d\\n\", number);\r\n    return 0;\r\n}', 'Correct', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    cout << \"Hello World\";\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <iostream>\r\nusing namespace std\r\nint main() {\r\n    cout << \"Hello World\"<<endl;\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    cout << \"Hello World\"<<endl;\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <iostream>\r\nusing namespace std;\r\nint main() {\r\n    cout << \"Hello World\";\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    cout << \"Hello World\";\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <iostream>\r\nusing namespace std\r\nint main() {\r\n    cout << \"Hello World!\";\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <iostream>\r\nusing namespace std;\r\nclass Rectangle \r\n{\r\n    int width, height;\r\n};\r\nint main() {\r\n    Rectangle r;\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27'),
(0, 1, 0, '#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    cout << \"Hello World\"\r\n    return 0;\r\n}', 'Wrong', 0, '2026-07-20 04:20:27');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `fullname` varchar(100) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `profile_image` varchar(255) DEFAULT 'default.png',
  `gender` enum('Male','Female','Other') DEFAULT 'Other',
  `college` varchar(100) DEFAULT NULL,
  `course` varchar(100) DEFAULT NULL,
  `level` int(11) DEFAULT 1,
  `xp` int(11) DEFAULT 0,
  `coins` int(11) DEFAULT 100,
  `streak` int(11) DEFAULT 0,
  `total_points` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_badges`
--

CREATE TABLE `user_badges` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `badge_id` int(11) DEFAULT NULL,
  `earned_date` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_progress`
--

CREATE TABLE `user_progress` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `language_id` int(11) DEFAULT NULL,
  `level_id` int(11) DEFAULT NULL,
  `completed_questions` int(11) DEFAULT 0,
  `completion_percentage` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `badges`
--
ALTER TABLE `badges`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `daily_challenges`
--
ALTER TABLE `daily_challenges`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `feedback`
--
ALTER TABLE `feedback`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `languages`
--
ALTER TABLE `languages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `leaderboard`
--
ALTER TABLE `leaderboard`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `levels`
--
ALTER TABLE `levels`
  ADD PRIMARY KEY (`id`),
  ADD KEY `language_id` (`language_id`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `rewards`
--
ALTER TABLE `rewards`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `user_badges`
--
ALTER TABLE `user_badges`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `badge_id` (`badge_id`);

--
-- Indexes for table `user_progress`
--
ALTER TABLE `user_progress`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `language_id` (`language_id`),
  ADD KEY `level_id` (`level_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `badges`
--
ALTER TABLE `badges`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `daily_challenges`
--
ALTER TABLE `daily_challenges`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `feedback`
--
ALTER TABLE `feedback`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `languages`
--
ALTER TABLE `languages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `leaderboard`
--
ALTER TABLE `leaderboard`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `levels`
--
ALTER TABLE `levels`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `rewards`
--
ALTER TABLE `rewards`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `user_badges`
--
ALTER TABLE `user_badges`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `user_progress`
--
ALTER TABLE `user_progress`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `feedback`
--
ALTER TABLE `feedback`
  ADD CONSTRAINT `feedback_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `leaderboard`
--
ALTER TABLE `leaderboard`
  ADD CONSTRAINT `leaderboard_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `levels`
--
ALTER TABLE `levels`
  ADD CONSTRAINT `levels_ibfk_1` FOREIGN KEY (`language_id`) REFERENCES `languages` (`id`);

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `user_badges`
--
ALTER TABLE `user_badges`
  ADD CONSTRAINT `user_badges_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `user_badges_ibfk_2` FOREIGN KEY (`badge_id`) REFERENCES `badges` (`id`);

--
-- Constraints for table `user_progress`
--
ALTER TABLE `user_progress`
  ADD CONSTRAINT `user_progress_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `user_progress_ibfk_2` FOREIGN KEY (`language_id`) REFERENCES `languages` (`id`),
  ADD CONSTRAINT `user_progress_ibfk_3` FOREIGN KEY (`level_id`) REFERENCES `levels` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
