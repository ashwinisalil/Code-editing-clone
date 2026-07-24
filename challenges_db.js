// challenges_db.js - Multi-language coding challenges and interview preparation questions data

window.challengesDatabase = {
    // ==========================================
    // C LANGUAGE CHALLENGES
    // ==========================================
    "C": {
        "easy": [
            {
                "id": 1,
                "title": "Print Hello World",
                "question": "Fix the missing semicolon in the printf statement to print 'Hello, World!'.",
                "incorrect": `#include <stdio.h>\nint main() {\n    printf("Hello, World!")\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    printf("Hello, World!");\n    return 0;\n}`,
                "hint1": "printf() is used to display output.",
                "hint2": "main() is the starting point of every C program."
            },
            {
                "id": 2,
                "title": "Add Two Numbers",
                "question": "Fix the sum operation to add 'a' and 'b' correctly.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int a, b, sum;\n    scanf("%d %d", &a, &b);\n    sum = a  b;\n    printf("%d", sum);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int a, b, sum;\n    scanf("%d %d", &a, &b);\n    sum = a + b;\n    printf("%d", sum);\n    return 0;\n}`,
                "hint1": "Use scanf() to take input.",
                "hint2": "Store the result in a third variable."
            },
            {
                "id": 3,
                "title": "Find Even or Odd",
                "question": "Fix the assignment operator inside the if condition to check for even numbers.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int n;\n    scanf("%d", &n);\n    if (n % 2 = 0)\n        printf("Even");\n    else\n        printf("Odd");\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int n;\n    scanf("%d", &n);\n    if (n % 2 == 0)\n        printf("Even");\n    else\n        printf("Odd");\n    return 0;\n}`,
                "hint1": "% gives the remainder.",
                "hint2": "A remainder of 0 means the number is even."
            },
            {
                "id": 4,
                "title": "Largest of Two Numbers",
                "question": "Add the missing semicolon to the printf statement for printing 'a'.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int a, b;\n    scanf("%d %d", &a, &b);\n    if (a > b)\n        printf("%d", a)\n    else\n        printf("%d", b);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int a, b;\n    scanf("%d %d", &a, &b);\n    if (a > b)\n        printf("%d", a);\n    else\n        printf("%d", b);\n    return 0;\n}`,
                "hint1": "Compare using >.",
                "hint2": "Use if...else."
            },
            {
                "id": 5,
                "title": "Swap Two Numbers",
                "question": "Fix the swap logic. Swapping should assign variables correctly using 'temp'.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int a, b, temp;\n    scanf("%d %d", &a, &b);\n    temp = a;\n    a == b;\n    b = temp;\n    printf("%d %d", a, b);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int a, b, temp;\n    scanf("%d %d", &a, &b);\n    temp = a;\n    a = b;\n    b = temp;\n    printf("%d %d", a, b);\n    return 0;\n}`,
                "hint1": "Use a temporary variable.",
                "hint2": "Save one value before replacing it."
            },
            {
                "id": 6,
                "title": "Find Factorial",
                "question": "Fix the initial value of fact. Factorial products should not start at 0.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int n, i, fact = 0;\n    scanf("%d", &n);\n    for (i = 1; i <= n; i++)\n        fact = fact * i;\n    printf("%d", fact);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int n, i, fact = 1;\n    scanf("%d", &n);\n    for (i = 1; i <= n; i++)\n        fact = fact * i;\n    printf("%d", fact);\n    return 0;\n}`,
                "hint1": "Start with fact = 1.",
                "hint2": "Multiply inside the loop."
            },
            {
                "id": 7,
                "title": "Multiplication Table",
                "question": "Fix the loop condition to print multiplication tables up to 10.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int n, i;\n    scanf("%d", &n);\n    for (i = 1; i < 10; i++)\n        printf("%d x %d = %d\\n", n, i, n * i);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int n, i;\n    scanf("%d", &n);\n    for (i = 1; i <= 10; i++)\n        printf("%d x %d = %d\\n", n, i, n * i);\n    return 0;\n}`,
                "hint1": "Use a loop from 1 to 10.",
                "hint2": "Multiply n * i."
            },
            {
                "id": 8,
                "title": "Reverse a Number",
                "question": "Add the statement inside the while loop to reduce the value of n by a factor of 10.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int n, rev = 0;\n    scanf("%d", &n);\n    while (n != 0) {\n        rev = rev * 10 + n % 10;\n    }\n    printf("%d", rev);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int n, rev = 0;\n    scanf("%d", &n);\n    while (n != 0) {\n        rev = rev * 10 + n % 10;\n        n = n / 10;\n    }\n    printf("%d", rev);\n    return 0;\n}`,
                "hint1": "Get the last digit using % 10.",
                "hint2": "Remove the last digit using / 10."
            },
            {
                "id": 9,
                "title": "Count Digits",
                "question": "Fix the syntax for incrementing the count variable.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int n, count = 0;\n    scanf("%d", &n);\n    while (n != 0) {\n        count+;\n        n = n / 10;\n    }\n    printf("%d", count);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int n, count = 0;\n    scanf("%d", &n);\n    while (n != 0) {\n        count++;\n        n = n / 10;\n    }\n    printf("%d", count);\n    return 0;\n}`,
                "hint1": "Count each loop iteration.",
                "hint2": "Divide the number by 10 each time."
            },
            {
                "id": 10,
                "title": "Check Positive, Negative or Zero",
                "question": "Fix the middle else condition syntax to check if number is negative.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int n;\n    scanf("%d", &n);\n    if (n > 0)\n        printf("Positive");\n    else (n < 0)\n        printf("Negative");\n    else\n        printf("Zero");\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int n;\n    scanf("%d", &n);\n    if (n > 0)\n        printf("Positive");\n    else if (n < 0)\n        printf("Negative");\n    else\n        printf("Zero");\n    return 0;\n}`,
                "hint1": "Compare the number with 0.",
                "hint2": "Use if, else if, and else."
            }
        ],
        "medium": [
            {
                "id": 1,
                "title": "Armstrong Number Check",
                "question": "Fix power statement base. Extract digit remainder to power sum.",
                "incorrect": `#include <stdio.h>\n#include <math.h>\nint main() {\n    int n, temp, digits = 0;\n    int sum = 0;\n    scanf("%d", &n);\n    temp = n;\n    while (temp != 0) {\n        digits++;\n        temp /= 10;\n    }\n    temp = n;\n    while (temp != 0) {\n        int digit = temp % 10;\n        sum += pow(temp, digits);\n        temp /= 10;\n    }\n    if (sum == n)\n        printf("Armstrong Number");\n    else\n        printf("Not Armstrong Number");\n    return 0;\n}`,
                "correct": `#include <stdio.h>\n#include <math.h>\nint main() {\n    int n, temp, digits = 0;\n    int sum = 0;\n    scanf("%d", &n);\n    temp = n;\n    while (temp != 0) {\n        digits++;\n        temp /= 10;\n    }\n    temp = n;\n    while (temp != 0) {\n        int digit = temp % 10;\n        sum += pow(digit, digits);\n        temp /= 10;\n    }\n    if (sum == n)\n        printf("Armstrong Number");\n    else\n        printf("Not Armstrong Number");\n    return 0;\n}`,
                "hint1": "Count the number of digits before calculating the sum.",
                "hint2": "Use pow(digit, count) for each extracted digit."
            },
            {
                "id": 2,
                "title": "Reverse a Number",
                "question": "Fix number division. Reduce value of n correctly in each iteration.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int n, reverse = 0;\n    scanf("%d", &n);\n    while (n != 0) {\n        int digit = n % 10;\n        reverse = reverse * 10 + digit;\n        n % 10;\n    }\n    printf("%d", reverse);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int n, reverse = 0;\n    scanf("%d", &n);\n    while (n != 0) {\n        int digit = n % 10;\n        reverse = reverse * 10 + digit;\n        n /= 10;\n    }\n    printf("%d", reverse);\n    return 0;\n}`,
                "hint1": "Use % 10 to get the last digit.",
                "hint2": "Multiply the reversed number by 10 before adding the next digit."
            },
            {
                "id": 3,
                "title": "Second Largest Element",
                "question": "Fix initial bounds of array variables. Use INT_MIN for largest limits.",
                "incorrect": `#include <stdio.h>\n#include <limits.h>\nint main() {\n    int n;\n    scanf("%d", &n);\n    int a[n];\n    int largest = 0, second = 0;\n    for (int i = 0; i < n; i++) {\n        scanf("%d", &a[i]);\n        if (a[i] > largest) {\n            second = largest;\n            largest = a[i];\n        } else if (a[i] > second && a[i] != largest) {\n            second = a[i];\n        }\n    }\n    printf("%d", second);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\n#include <limits.h>\nint main() {\n    int n;\n    scanf("%d", &n);\n    int a[n];\n    int largest = INT_MIN, second = INT_MIN;\n    for (int i = 0; i < n; i++) {\n        scanf("%d", &a[i]);\n        if (a[i] > largest) {\n            second = largest;\n            largest = a[i];\n        } else if (a[i] > second && a[i] != largest) {\n            second = a[i];\n        }\n    }\n    printf("%d", second);\n    return 0;\n}`,
                "hint1": "Maintain two variables: largest and second largest.",
                "hint2": "Update both while traversing the array."
            },
            {
                "id": 4,
                "title": "Anagram Check",
                "question": "Fix logic for length inequality checker. Anagrams should check string lengths.",
                "incorrect": `#include <stdio.h>\n#include <string.h>\nint main() {\n    char s1[100], s2[100];\n    int count[256] = {0};\n    scanf("%s %s", s1, s2);\n    if (strlen(s1) == strlen(s2)) {\n        printf("Not Anagram");\n        return 0;\n    }\n    for (int i = 0; s1[i]; i++) {\n        count[s1[i]]++;\n        count[s2[i]]--;\n    }\n    for (int i = 0; i < 256; i++) {\n        if (count[i] != 0) {\n            printf("Not Anagram");\n            return 0;\n        }\n    }\n    printf("Anagram");\n    return 0;\n}`,
                "correct": `#include <stdio.h>\n#include <string.h>\nint main() {\n    char s1[100], s2[100];\n    int count[256] = {0};\n    scanf("%s %s", s1, s2);\n    if (strlen(s1) != strlen(s2)) {\n        printf("Not Anagram");\n        return 0;\n    }\n    for (int i = 0; s1[i]; i++) {\n        count[s1[i]]++;\n        count[s2[i]]--;\n    }\n    for (int i = 0; i < 256; i++) {\n        if (count[i] != 0) {\n            printf("Not Anagram");\n            return 0;\n        }\n    }\n    printf("Anagram");\n    return 0;\n}`,
                "hint1": "If lengths differ, they cannot be anagrams.",
                "hint2": "Count character frequencies using an array."
            },
            {
                "id": 5,
                "title": "Matrix Multiplication",
                "question": "Initialize matrix values to 0 before calculating product sum.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int a[2][2], b[2][2], c[2][2];\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 2; j++)\n            scanf("%d", &a[i][j]);\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 2; j++)\n            scanf("%d", &b[i][j]);\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 2; j++) {\n            for (int k = 0; k < 2; k++)\n                c[i][j] += a[i][k] * b[k][j];\n        }\n    }\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 2; j++)\n            printf("%d ", c[i][j]);\n        printf("\\n");\n    }\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int a[2][2], b[2][2], c[2][2];\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 2; j++)\n            scanf("%d", &a[i][j]);\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 2; j++)\n            scanf("%d", &b[i][j]);\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 2; j++) {\n            c[i][j] = 0;\n            for (int k = 0; k < 2; k++)\n                c[i][j] += a[i][k] * b[k][j];\n        }\n    }\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 2; j++)\n            printf("%d ", c[i][j]);\n        printf("\\n");\n    }\n    return 0;\n}`,
                "hint1": "Columns of the first matrix must equal rows of the second.",
                "hint2": "Use three nested loops."
            },
            {
                "id": 6,
                "title": "Remove Duplicates",
                "question": "Fix shift bounds inside nested loop. Re-index loop values cleanly.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int n;\n    scanf("%d", &n);\n    int a[100];\n    for (int i = 0; i < n; i++)\n        scanf("%d", &a[i]);\n    for (int i = 0; i < n; i++) {\n        for (int j = i + 1; j < n;) {\n            if (a[i] == a[j]) {\n                for (int k = j; k < n; k++)\n                    a[k] = a[k + 1];\n                n--;\n            } else {\n                j++;\n            }\n        }\n    }\n    for (int i = 0; i < n; i++)\n        printf("%d ", a[i]);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int n;\n    scanf("%d", &n);\n    int a[100];\n    for (int i = 0; i < n; i++)\n        scanf("%d", &a[i]);\n    for (int i = 0; i < n; i++) {\n        for (int j = i + 1; j < n;) {\n            if (a[i] == a[j]) {\n                for (int k = j; k < n - 1; k++)\n                    a[k] = a[k + 1];\n                n--;\n            } else {\n                j++;\n            }\n        }\n    }\n    for (int i = 0; i < n; i++)\n        printf("%d ", a[i]);\n    return 0;\n}`,
                "hint1": "Compare every element with the remaining elements.",
                "hint2": "Shift elements left after removing duplicates."
            },
            {
                "id": 7,
                "title": "Character Frequency",
                "question": "Increment count in freq array using characters as keys.",
                "incorrect": `#include <stdio.h>\nint main() {\n    char str[100];\n    int freq[256] = {0};\n    scanf("%s", str);\n    for (int i = 0; str[i]; i++)\n        freq[i]++;\n    for (int i = 0; i < 256; i++) {\n        if (freq[i] > 0)\n            printf("%c = %d\\n", i, freq[i]);\n    }\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    char str[100];\n    int freq[256] = {0};\n    scanf("%s", str);\n    for (int i = 0; str[i]; i++)\n        freq[str[i]]++;\n    for (int i = 0; i < 256; i++) {\n        if (freq[i] > 0)\n            printf("%c = %d\\n", i, freq[i]);\n    }\n    return 0;\n}`,
                "hint1": "Use an array of size 256.",
                "hint2": "Increment the frequency for each character."
            },
            {
                "id": 8,
                "title": "Decimal to Binary",
                "question": "Correct the print statement to output remainders in reverse direction.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int n, binary[32], i = 0;\n    scanf("%d", &n);\n    while (n > 0) {\n        binary[i++] = n % 2;\n        n /= 2;\n    }\n    for (int j = 0; j < i; j++)\n        printf("%d", binary[j]);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int n, binary[32], i = 0;\n    scanf("%d", &n);\n    while (n > 0) {\n        binary[i++] = n % 2;\n        n /= 2;\n    }\n    for (int j = i - 1; j >= 0; j--)\n        printf("%d", binary[j]);\n    return 0;\n}`,
                "hint1": "Divide the number by 2 repeatedly.",
                "hint2": "Store remainders and print them in reverse order."
            },
            {
                "id": 9,
                "title": "Prime Numbers Between Range",
                "question": "Fix prime logic checking index bounds. Start inner loop at 2.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int a, b;\n    scanf("%d%d", &a, &b);\n    for (int i = a; i <= b; i++) {\n        int prime = 1;\n        if (i < 2)\n            continue;\n        for (int j = 1; j * j <= i; j++) {\n            if (i % j == 0) {\n                prime = 0;\n                break;\n            }\n        }\n        if (prime)\n            printf("%d ", i);\n    }\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int a, b;\n    scanf("%d%d", &a, &b);\n    for (int i = a; i <= b; i++) {\n        int prime = 1;\n        if (i < 2)\n            continue;\n        for (int j = 2; j * j <= i; j++) {\n            if (i % j == 0) {\n                prime = 0;\n                break;\n            }\n        }\n        if (prime)\n            printf("%d ", i);\n    }\n    return 0;\n}`,
                "hint1": "Check divisibility only up to i * i <= n.",
                "hint2": "Skip numbers smaller than 2."
            },
            {
                "id": 10,
                "title": "Selection Sort",
                "question": "Fix sort index min checker. Swap outer loop element with minimum element.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int n;\n    scanf("%d", &n);\n    int a[100];\n    for (int i = 0; i < n; i++)\n        scanf("%d", &a[i]);\n    for (int i = 0; i < n - 1; i++) {\n        int min = i;\n        for (int j = i + 1; j < n; j++) {\n            if (a[j] < a[min])\n                min = j;\n        }\n        int temp = a[i];\n        a[i] = a[i];\n        a[min] = temp;\n    }\n    for (int i = 0; i < n; i++)\n        printf("%d ", a[i]);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int n;\n    scanf("%d", &n);\n    int a[100];\n    for (int i = 0; i < n; i++)\n        scanf("%d", &a[i]);\n    for (int i = 0; i < n - 1; i++) {\n        int min = i;\n        for (int j = i + 1; j < n; j++) {\n            if (a[j] < a[min])\n                min = j;\n        }\n        int temp = a[i];\n        a[i] = a[min];\n        a[min] = temp;\n    }\n    for (int i = 0; i < n; i++)\n        printf("%d ", a[i]);\n    return 0;\n}`,
                "hint1": "Find the smallest element in the unsorted part.",
                "hint2": "Swap it with the current position."
            }
        ],
        "hard": [
            {
                "id": 1,
                "title": "Quick Sort",
                "question": "Fix partitioning swap sequence inside the array loop helper.",
                "incorrect": `// Quick Sort implementation\n#include <stdio.h>\nvoid quickSort(int a[], int low, int high) {\n    if (low < high) {\n        int pivot = a[high];\n        int i = low - 1;\n        for (int j = low; j < high; j++) {\n            if (a[j] < pivot) {\n                i++;\n                int temp = a[i];\n                a[i] = a[i];\n                a[j] = temp;\n            }\n        }\n        int temp = a[i + 1];\n        a[i + 1] = a[high];\n        a[high] = temp;\n        int pi = i + 1;\n        quickSort(a, low, pi - 1);\n        quickSort(a, pi + 1, high);\n    }\n}`,
                "correct": `// Quick Sort implementation\n#include <stdio.h>\nvoid quickSort(int a[], int low, int high) {\n    if (low < high) {\n        int pivot = a[high];\n        int i = low - 1;\n        for (int j = low; j < high; j++) {\n            if (a[j] < pivot) {\n                i++;\n                int temp = a[i];\n                a[i] = a[j];\n                a[j] = temp;\n            }\n        }\n        int temp = a[i + 1];\n        a[i + 1] = a[high];\n        a[high] = temp;\n        int pi = i + 1;\n        quickSort(a, low, pi - 1);\n        quickSort(a, pi + 1, high);\n    }\n}`,
                "hint1": "Choose a pivot element and partition the array around it.",
                "hint2": "Recursively sort the left and right partitions."
            },
            {
                "id": 2,
                "title": "Merge Sort",
                "question": "Fix final array merge loop copying indices correctly from temp buffer.",
                "incorrect": `#include<stdio.h>\nvoid merge(int a[],int l,int m,int r){\n    int i=l,j=m+1,k=0,temp[100];\n    while(i<=m && j<=r){\n        if(a[i]<a[j])\n            temp[k++]=a[i++];\n        else\n            temp[k++]=a[j++];\n    }\n    while(i<=m)\n        temp[k++]=a[i++];\n    while(j<=r)\n        temp[k++]=a[j++];\n    for(i=l,k=0;i<=r;i++,k++)\n        a[k]=temp[k];\n}`,
                "correct": `#include<stdio.h>\nvoid merge(int a[],int l,int m,int r){\n    int i=l,j=m+1,k=0,temp[100];\n    while(i<=m && j<=r){\n        if(a[i]<a[j])\n            temp[k++]=a[i++];\n        else\n            temp[k++]=a[j++];\n    }\n    while(i<=m)\n        temp[k++]=a[i++];\n    while(j<=r)\n        temp[k++]=a[j++];\n    for(i=l,k=0;i<=r;i++,k++)\n        a[i]=temp[k];\n}`,
                "hint1": "Divide the array into two halves.",
                "hint2": "Merge two sorted halves into one sorted array."
            },
            {
                "id": 3,
                "title": "Binary Search Using Recursion",
                "question": "Fix binary recursive index bounds search logic inside main.",
                "incorrect": `#include<stdio.h>\nint binary(int a[],int l,int r,int key){\n    if(l>r)\n        return -1;\n    int mid=(l+r)/2;\n    if(a[mid]==key)\n        return mid;\n    if(key<a[mid])\n        return binary(a,l,mid-1,key);\n    return binary(a,mid+1,r,key);\n}\nint main(){\n    int n,key;\n    scanf("%d",&n);\n    for(int i=0;i<n;i++)\n        scanf("%d",&a[i]);\n    scanf("%d",&key);\n    int pos=binary(a,0,n-1,key);\n    printf("%d",pos);\n    return 0;\n}`,
                "correct": `#include<stdio.h>\nint binary(int a[],int l,int r,int key){\n    if(l>r)\n        return -1;\n    int mid=(l+r)/2;\n    if(a[mid]==key)\n        return mid;\n    if(key<a[mid])\n        return binary(a,l,mid-1,key);\n    return binary(a,mid+1,r,key);\n}\nint main(){\n    int n,key;\n    scanf("%d",&n);\n    int a[n];\n    for(int i=0;i<n;i++)\n        scanf("%d",&a[i]);\n    scanf("%d",&key);\n    int pos=binary(a,0,n-1,key);\n    printf("%d",pos);\n    return 0;\n}`,
                "hint1": "The array must already be sorted.",
                "hint2": "Compare the key with the middle element."
            },
            {
                "id": 4,
                "title": "Quick Sort in Array",
                "question": "Fix swap parameters by passing pointer addresses of elements.",
                "incorrect": `#include <stdio.h>\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\nint partition(int arr[], int low, int high) {\n    int pivot = arr[high];\n    int i = low - 1;\n    for(int j = low; j < high; j++) {\n        if(arr[j] < pivot) {\n            i++;\n            swap(arr[i], arr[j]);\n        }\n    }\n    swap(&arr[i+1], &arr[high]);\n    return i+1;\n}`,
                "correct": `#include <stdio.h>\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\nint partition(int arr[], int low, int high) {\n    int pivot = arr[high];\n    int i = low - 1;\n    for(int j = low; j < high; j++) {\n        if(arr[j] < pivot) {\n            i++;\n            swap(&arr[i], &arr[j]);\n        }\n    }\n    swap(&arr[i+1], &arr[high]);\n    return i+1;\n}`,
                "hint1": "Select a value to divide the array into two parts.",
                "hint2": "Move smaller elements before it and bigger elements after it."
            },
            {
                "id": 5,
                "title": "Remove Duplicate Elements",
                "question": "Fix shift loop variable indices inside nested duplicate remover.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int a[100], n;\n    scanf("%d",&n);\n    for(int i=0;i<n;i++)\n        scanf("%d",&a[i]);\n    for(int i=0;i<n;i++) {\n        for(int j=i+1;j<n;) {\n            if(a[i]==a[j]) {\n                for(int k=j;k<n;k++)\n                    a[k]=a[k+1];\n                n--;\n            } else\n                j++;\n        }\n    }\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int a[100], n;\n    scanf("%d",&n);\n    for(int i=0;i<n;i++)\n        scanf("%d",&a[i]);\n    for(int i=0;i<n;i++) {\n        for(int j=i+1;j<n;) {\n            if(a[i]==a[j]) {\n                for(int k=j;k<n-1;k++)\n                    a[k]=a[k+1];\n                n--;\n            } else\n                j++;\n        }\n    }\n    return 0;\n}`,
                "hint1": "Compare every element with the remaining elements.",
                "hint2": "Shift the array after finding a repeated value."
            },
            {
                "id": 6,
                "title": "Character Frequency in String",
                "question": "Fix array loop bounds boundary condition check inside character string indexer.",
                "incorrect": `#include <stdio.h>\nint main() {\n    char str[100];\n    int freq[256]={0};\n    scanf("%s",str);\n    for(int i=0;str[i]<='\\0';i++)\n        freq[(unsigned char)str[i]]++;\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    char str[100];\n    int freq[256]={0};\n    scanf("%s",str);\n    for(int i=0;str[i]!='\\0';i++)\n        freq[(unsigned char)str[i]]++;\n    return 0;\n}`,
                "hint1": "Use character values as positions in an array.",
                "hint2": "Increase the count whenever the character appears."
            },
            {
                "id": 7,
                "title": "Armstrong Number Check",
                "question": "Fix initial bounds of temp variable inside digit calculation loops.",
                "incorrect": `#include <stdio.h>\n#include <math.h>\nint main() {\n    int num,temp,digits=0, sum=0,rem;\n    scanf("%d",&num);\n    temp=0;\n    while(temp!=0) {\n        digits++;\n        temp/=10;\n    }\n    return 0;\n}`,
                "correct": `#include <stdio.h>\n#include <math.h>\nint main() {\n    int num,temp,digits=0, sum=0,rem;\n    scanf("%d",&num);\n    temp=num;\n    while(temp!=0) {\n        digits++;\n        temp/=10;\n    }\n    return 0;\n}`,
                "hint1": "Count the total digits before calculation.",
                "hint2": "Add each digit raised to the digit count."
            },
            {
                "id": 8,
                "title": "Find Missing Number",
                "question": "Correct sequence total sum formula block.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int a[100], n;\n    int total=0, sum=0;\n    scanf("%d",&n);\n    for(int i=0;i<n-1;i++) {\n        scanf("%d",&a[i]);\n        sum += a[i];\n    }\n    total = n*(n-1)/2;\n    printf("Missing number = %d", total-sum);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int a[100], n;\n    int total=0, sum=0;\n    scanf("%d",&n);\n    for(int i=0;i<n-1;i++) {\n        scanf("%d",&a[i]);\n        sum += a[i];\n    }\n    total = n*(n+1)/2;\n    printf("Missing number = %d", total-sum);\n    return 0;\n}`,
                "hint1": "Find the sum of the complete sequence.",
                "hint2": "Subtract the available values from the expected total."
            },
            {
                "id": 9,
                "title": "Reverse Words in Sentence",
                "question": "Correct string library function call to read strings with spaces.",
                "incorrect": `#include <stdio.h>\n#include <string.h>\nint main() {\n    char str[200];\n    char words[20][50];\n    int count=0;\n    scanf("%s", str);\n    char *token=strtok(str," ");\n    return 0;\n}`,
                "correct": `#include <stdio.h>\n#include <string.h>\nint main() {\n    char str[200];\n    char words[20][50];\n    int count=0;\n    gets(str);\n    char *token=strtok(str," ");\n    return 0;\n}`,
                "hint1": "Store each word separately.",
                "hint2": "Display stored words from the last position."
            },
            {
                "id": 10,
                "title": "Maximum Difference in Array",
                "question": "Correct largest difference tracker comparison condition in array loops.",
                "incorrect": `#include <stdio.h>\nint main() {\n    int a[100],n;\n    scanf("%d",&n);\n    for(int i=0;i<n;i++)\n        scanf("%d",&a[i]);\n    int min=a[0];\n    int diff=0;\n    for(int i=1;i<n;i++) {\n        if(a[i]-min < diff)\n            diff=a[i]-min;\n        if(a[i]<min)\n            min=a[i];\n    }\n    printf("Maximum difference = %d",diff);\n    return 0;\n}`,
                "correct": `#include <stdio.h>\nint main() {\n    int a[100],n;\n    scanf("%d",&n);\n    for(int i=0;i<n;i++)\n        scanf("%d",&a[i]);\n    int min=a[0];\n    int diff=0;\n    for(int i=1;i<n;i++) {\n        if(a[i]-min > diff)\n            diff=a[i]-min;\n        if(a[i]<min)\n            min=a[i];\n    }\n    printf("Maximum difference = %d",diff);\n    return 0;\n}`,
                "hint1": "Keep the smallest value found so far.",
                "hint2": "Find the biggest difference using later elements."
            }
        ],
        "interviews": [
            {"q": "What is the difference between = and == in C?", "a": "'=' is the assignment operator used to store a value in a variable, while '==' is the relational equality operator used to compare two values for equality."},
            {"q": "What is a pointer? Why are pointers used in C?", "a": "A pointer is a variable that stores the memory address of another variable. They are used for dynamic memory allocation, array traversal, and call-by-reference parameter passing."},
            {"q": "What is the difference between call by value and call by reference?", "a": "In call-by-value, a copy of the argument is passed to the function; modifications do not affect original values. In call-by-reference, the memory addresses are passed; modifications directly affect the caller's arguments."},
            {"q": "What is the difference between malloc(), calloc(), realloc(), and free()?", "a": "malloc() allocates uninitialized memory. calloc() allocates memory and initializes all bytes to zero. realloc() resizes previously allocated memory. free() releases allocated memory back to the heap."},
            {"q": "What is the difference between a structure (struct) and a union?", "a": "In a struct, each member has its own memory location; total size is the sum of members' sizes. In a union, all members share the same memory space; total size is equal to the size of the largest member."},
            {"q": "What is recursion?", "a": "Recursion is a process where a function calls itself directly or indirectly to solve a problem. It requires a base case to terminate execution, preventing infinite loops."},
            {"q": "What is the difference between while, do-while, and for loops?", "a": "while is an entry-controlled loop. do-while is an exit-controlled loop (runs at least once). for is a compact counter-controlled loop suitable when iterations count is known beforehand."},
            {"q": "What is the difference between stack memory and heap memory?", "a": "Stack memory is automatically managed, fast, and structured (LIFO) for local variables. Heap memory is manually managed (malloc/free), larger, slower, and allows dynamic allocation."},
            {"q": "What is the difference between an array and a pointer?", "a": "An array is a collection of contiguous memory elements with a fixed size. A pointer is a variable that holds a memory address and can be changed to point elsewhere."},
            {"q": "What is the difference between a macro (#define) and a function?", "a": "Macros are processed by the preprocessor before compilation via literal text substitution. Functions are compiled blocks of code evaluated at runtime with type check security."}
        ]
    },

    // ==========================================
    // C++ LANGUAGE CHALLENGES
    // ==========================================
    "C++": {
        "easy": [
            {
                "id": 1,
                "title": "Print Hello World",
                "question": "Fix the missing semicolon in the namespace statement.",
                "incorrect": `#include <iostream>\nusing namespace std\nint main()\n{\n    std::cout << "Hello World!";\n    return 0;\n}`,
                "correct": `#include <iostream>\nusing namespace std;\nint main()\n{\n    std::cout << "Hello World!";\n    return 0;\n}`,
                "hint1": "Check the using namespace line.",
                "hint2": "Every statement should end correctly."
            },
            {
                "id": 2,
                "title": "Add Two Numbers",
                "question": "Fix the missing statement terminator on the variable initializations line.",
                "incorrect": `#include <iostream>\nusing namespace std;\nint main()\n{\n int a = 10, b = 20\n cout << a + b;\n  return 0;\n}`,
                "correct": `#include <iostream>\nusing namespace std;\nint main()\n{\n int a = 10, b = 20;\n cout << a + b;\n  return 0;\n}`,
                "hint1": "One statement is missing its terminator.",
                "hint2": "Check variable declarations."
            },
            {
                "id": 3,
                "title": "Input a Number",
                "question": "Correct the misspelled variable name used for input reading.",
                "incorrect": `#include <iostream>\nusing namespace std;\nint main()\n{\n    int num;\n    cin >> number;\n    cout << num;\n    return 0;\n}`,
                "correct": `#include <iostream>\nusing namespace std;\nint main()\n{\n    int num;\n    cin >> num;\n    cout << num;\n    return 0;\n}`,
                "hint1": "Check the variable name used for input.",
                "hint2": "The variable name must match the declaration."
            },
            {
                "id": 4,
                "title": "If Statement",
                "question": "Fix the condition statement inside if. It should compare instead of assigning.",
                "incorrect": `#include <iostream>\nusing namespace std;\nint main() {\n    int x = 5;\n    if(x = 10)\n    {\n        cout << "Equal";\n    }\n}`,
                "correct": `#include <iostream>\nusing namespace std;\nint main() {\n    int x = 5;\n    if(x == 10)\n    {\n        cout << "Equal";\n    }\n}`,
                "hint1": "Compare two values correctly.",
                "hint2": "Don't confuse assignment (=) with comparison (==)."
            },
            {
                "id": 5,
                "title": "While Loop",
                "question": "Add variable increment logic inside the while loop so it terminates.",
                "incorrect": `#include <iostream>\nusing namespace std;\nint main()\n{\n    int i = 1;\n    while(i <= 5)\n    {\n        cout << i << endl;\n    }\n}`,
                "correct": `#include <iostream>\nusing namespace std;\nint main()\n{\n    int i = 1;\n    while(i <= 5)\n    {\n        cout << i << endl;\n        i++;\n    }\n}`,
                "hint1": "The loop never updates its control variable.",
                "hint2": "Increment 'i' inside the loop body."
            },
            {
                "id": 6,
                "title": "For Loop",
                "question": "Fix the missing statement separator inside the loop controls.",
                "incorrect": `#include <iostream>\nusing namespace std;\nint main()\n{\n    for(int i=1; i<=5 i++)\n    {\n        cout << i;\n    }\n}`,
                "correct": `#include <iostream>\nusing namespace std;\nint main()\n{\n    for(int i=1; i<=5; i++)\n    {\n        cout << i;\n    }\n}`,
                "hint1": "Check the syntax of the for loop.",
                "hint2": "Loops need semicolons to separate initialization, condition, and increment."
            },
            {
                "id": 7,
                "title": "Variable Declaration",
                "question": "Fix the wrong keyword type utilized for variable declarations.",
                "incorrect": `#include <iostream>\nusing namespace std;\nint main()\n{\n    integer a = 5;\n    cout << a;\n}`,
                "correct": `#include <iostream>\nusing namespace std;\nint main()\n{\n    int a = 5;\n    cout << a;\n}`,
                "hint1": "Verify the correct C++ data type.",
                "hint2": "Use 'int' instead of 'integer'."
            },
            {
                "id": 8,
                "title": "Missing Header",
                "question": "Add the missing iostream library header at the top.",
                "incorrect": `using namespace std;\nint main() {\n cout << "Hi";\n}`,
                "correct": `#include <iostream>\nusing namespace std;\nint main() {\n cout << "Hi";\n}`,
                "hint1": "A required header file is missing.",
                "hint2": "Use #include <iostream> to utilize cout."
            },
            {
                "id": 9,
                "title": "Character Variable",
                "question": "Fix wrong character delimiters. Strings and single characters have different tokens.",
                "incorrect": `#include <iostream>\nusing namespace std;\nint main()\n{\n    char ch = "A";\n    cout << ch;\n}`,
                "correct": `#include <iostream>\nusing namespace std;\nint main()\n{\n    char ch = 'A';\n    cout << ch;\n}`,
                "hint1": "Character literals and string literals are different.",
                "hint2": "Character values require single quotes."
            },
            {
                "id": 10,
                "title": "Return Statement",
                "question": "Add the return statement for standard function outputs inside main.",
                "incorrect": `#include <iostream>\nusing namespace std;\nint main()\n{\n    cout << "Done";\n}`,
                "correct": `#include <iostream>\nusing namespace std;\nint main()\n{\n    cout << "Done";\n    return 0;\n}`,
                "hint1": "Consider how the main() function usually ends.",
                "hint2": "Return an exit status code of 0."
            }
        ],
        "medium": [
            {
                "id": 1,
                "title": "Largest Element in Array",
                "question": "Correct the input loop bounds index check.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint main() {\n    int arr[5];\n    for(int i=0; i<=5; i++) {\n        cin>>arr[i];\n    }\n    return 0;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint main() {\n    int arr[5];\n    for(int i=0; i<5; i++) {\n        cin>>arr[i];\n    }\n    return 0;\n}`,
                "hint1": "Check the array size.",
                "hint2": "Is the loop condition correct while taking input?"
            },
            {
                "id": 2,
                "title": "Reverse a String",
                "question": "Correct starting index value to print reversed characters.",
                "incorrect": `#include<iostream>\n#include<string>\nusing namespace std;\nint main() {\n    string str;\n    getline(cin, str);\n    for(int i=str.length(); i>=0; i--) {\n        cout<<str[i];\n    }\n    return 0;\n}`,
                "correct": `#include<iostream>\n#include<string>\nusing namespace std;\nint main() {\n    string str;\n    getline(cin, str);\n    for(int i=str.length()-1; i>=0; i--) {\n        cout<<str[i];\n    }\n    return 0;\n}`,
                "hint1": "String indexing starts from 0.",
                "hint2": "Check the starting value of i."
            },
            {
                "id": 3,
                "title": "Function to Find Square",
                "question": "Return the calculated value inside square function.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint square(int n) {\n    n*n;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint square(int n) {\n    return n*n;\n}`,
                "hint1": "Is the function returning a value?",
                "hint2": "Look at the function body carefully."
            },
            {
                "id": 4,
                "title": "Count Even Numbers",
                "question": "Correct comparison checker syntax inside even number calculator.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint main() {\n    int arr[5], count=0;\n    for(int i=0; i<5; i++) cin>>arr[i];\n    for(int i=0; i<5; i++) {\n        if(arr[i]%2=0)\n            count++;\n    }\n    return 0;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint main() {\n    int arr[5], count=0;\n    for(int i=0; i<5; i++) cin>>arr[i];\n    for(int i=0; i<5; i++) {\n        if(arr[i]%2==0)\n            count++;\n    }\n    return 0;\n}`,
                "hint1": "Check the comparison operator.",
                "hint2": "Assignment and comparison are different."
            },
            {
                "id": 5,
                "title": "Multiplication Table Function",
                "question": "Add missing statement terminator inside main function.",
                "incorrect": `#include<iostream>\nusing namespace std;\nvoid table(int n) {\n    for(int i=1;i<=10;i++) cout<<n*i<<endl;\n}\nint main() {\n    int num;\n    cin>>num\n    table(num);\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nvoid table(int n) {\n    for(int i=1;i<=10;i++) cout<<n*i<<endl;\n}\nint main() {\n    int num;\n    cin>>num;\n    table(num);\n}`,
                "hint1": "One statement is incomplete.",
                "hint2": "Check the input statement."
            },
            {
                "id": 6,
                "title": "Sum of Array Elements",
                "question": "Initialize accumulation sum variable before array calculation loops.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint main() {\n    int arr[5], sum;\n    for(int i=0;i<5;i++) cin>>arr[i];\n    for(int i=0;i<5;i++) sum += arr[i];\n    return 0;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint main() {\n    int arr[5], sum = 0;\n    for(int i=0;i<5;i++) cin>>arr[i];\n    for(int i=0;i<5;i++) sum += arr[i];\n    return 0;\n}`,
                "hint1": "Is the accumulator initialized?",
                "hint2": "Uninitialized variables can produce unexpected results."
            },
            {
                "id": 7,
                "title": "Check Prime Number",
                "question": "Use correct comparison operator inside the final condition block.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint main() {\n    int n, count=0;\n    cin>>n;\n    for(int i=1;i<=n;i++) if(n%i==0) count++;\n    if(count=2)\n        cout<<"Prime";\n    return 0;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint main() {\n    int n, count=0;\n    cin>>n;\n    for(int i=1;i<=n;i++) if(n%i==0) count++;\n    if(count==2)\n        cout<<"Prime";\n    return 0;\n}`,
                "hint1": "Check the final if condition.",
                "hint2": "Comparison operator is required."
            },
            {
                "id": 8,
                "title": "Calculator Using Switch",
                "question": "Add missing colon terminator to case statements.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint main() {\n    char op; int a,b;\n    cin>>a>>op>>b;\n    switch(op) {\n        case '+':\n            cout<<a+b; break;\n        case '-'\n            cout<<a-b; break;\n    }\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint main() {\n    char op; int a,b;\n    cin>>a>>op>>b;\n    switch(op) {\n        case '+':\n            cout<<a+b; break;\n        case '-':\n            cout<<a-b; break;\n    }\n}`,
                "hint1": "Check the syntax of case.",
                "hint2": "Every case label follows a specific format."
            },
            {
                "id": 9,
                "title": "Find Maximum Function",
                "question": "Ensure function returns a value in all code flows.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint maximum(int a,int b) {\n    if(a>b) return a;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint maximum(int a,int b) {\n    if(a>b) return a;\n    else return b;\n}`,
                "hint1": "Does the function return a value in every possible case?",
                "hint2": "Think about what happens when b is larger."
            },
            {
                "id": 10,
                "title": "Matrix Addition (2x2)",
                "question": "Fix index syntax array selector inside matrix calculations.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint main() {\n    int a[2][2], b[2][2], c[2][2];\n    for(int i=0;i<2;i++) {\n        for(int j=0;j<2;j++) {\n            c[i][j]=a[i][j]+b[i];\n        }\n    }\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint main() {\n    int a[2][2], b[2][2], c[2][2];\n    for(int i=0;i<2;i++) {\n        for(int j=0;j<2;j++) {\n            c[i][j]=a[i][j]+b[i][j];\n        }\n    }\n}`,
                "hint1": "Check the indexing of the second matrix.",
                "hint2": "Both row and column indices should be used consistently."
            }
        ],
        "hard": [
            {
                "id": 1,
                "title": "Class and Object",
                "question": "Add terminator semicolon at the end of class definition block.",
                "incorrect": `#include<iostream>\nusing namespace std;\nclass Student {\npublic:\n    string name;\n    void display() {\n        cout<<"Name: "<<name<<endl;\n    }\n}\nint main() {\n    Student s;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nclass Student {\npublic:\n    string name;\n    void display() {\n        cout<<"Name: "<<name<<endl;\n    }\n};\nint main() {\n    Student s;\n}`,
                "hint1": "Check the end of the class definition.",
                "hint2": "Every class definition should end with a semicolon."
            },
            {
                "id": 2,
                "title": "Constructor",
                "question": "Pass necessary arguments to custom class instantiation.",
                "incorrect": `#include<iostream>\nusing namespace std;\nclass Rectangle {\npublic:\n    int length, width;\n    Rectangle(int l,int w) {\n        length=l; width=w;\n    }\n};\nint main() {\n    Rectangle r;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nclass Rectangle {\npublic:\n    int length, width;\n    Rectangle(int l,int w) {\n        length=l; width=w;\n    }\n};\nint main() {\n    Rectangle r(10, 5);\n}`,
                "hint1": "Does the constructor require arguments?",
                "hint2": "Check object creation in main()."
            },
            {
                "id": 3,
                "title": "Inheritance",
                "question": "Fix functional calls syntax. Execute function using parenthesis.",
                "incorrect": `#include<iostream>\nusing namespace std;\nclass Animal {\npublic:\n    void sound() { cout<<"Sound"<<endl; }\n};\nclass Dog : public Animal {};\nint main() {\n    Dog d;\n    d.sound;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nclass Animal {\npublic:\n    void sound() { cout<<"Sound"<<endl; }\n};\nclass Dog : public Animal {};\nint main() {\n    Dog d;\n    d.sound();\n}`,
                "hint1": "Functions must be called correctly.",
                "hint2": "Check the syntax used to invoke sound()."
            },
            {
                "id": 4,
                "title": "Pointer",
                "question": "Assign variable address using reference operator instead of direct values.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint main() {\n    int x=10;\n    int *ptr;\n    ptr=x;\n    cout<<*ptr;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint main() {\n    int x=10;\n    int *ptr;\n    ptr=&x;\n    cout<<*ptr;\n}`,
                "hint1": "A pointer stores an address, not a value.",
                "hint2": "Check the assignment to ptr."
            },
            {
                "id": 5,
                "title": "Dynamic Memory Allocation",
                "question": "Use correct array brackets to release dynamic array memory buffer.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint main() {\n    int *arr = new int[5];\n    delete arr;\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint main() {\n    int *arr = new int[5];\n    delete[] arr;\n}`,
                "hint1": "Check the loop boundary.",
                "hint2": "Arrays allocated with new[] should be deallocated appropriately."
            },
            {
                "id": 6,
                "title": "File Handling",
                "question": "Add missing statement terminator inside file opening lines.",
                "incorrect": `#include<iostream>\n#include<fstream>\nusing namespace std;\nint main() {\n    ofstream file;\n    file.open("data.txt")\n    file.close();\n}`,
                "correct": `#include<iostream>\n#include<fstream>\nusing namespace std;\nint main() {\n    ofstream file;\n    file.open("data.txt");\n    file.close();\n}`,
                "hint1": "One statement is incomplete.",
                "hint2": "Check the line where the file is opened."
            },
            {
                "id": 7,
                "title": "Recursion",
                "question": "Fix factorials recursive function base case to handle 0.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint factorial(int n) {\n    if(n==1) return 1;\n    return n*factorial(n-1);\n}\nint main() {\n    cout<<factorial(0);\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint factorial(int n) {\n    if(n<=1) return 1;\n    return n*factorial(n-1);\n}\nint main() {\n    cout<<factorial(0);\n}`,
                "hint1": "Think about the smallest valid input.",
                "hint2": "Does the recursive function handle every base case?"
            },
            {
                "id": 8,
                "title": "Exception Handling",
                "question": "Fix exception catch type. Caught types must match thrown types.",
                "incorrect": `#include<iostream>\nusing namespace std;\nint main() {\n    try {\n        throw "Error";\n    } catch(int msg) {\n        cout<<msg;\n    }\n}`,
                "correct": `#include<iostream>\nusing namespace std;\nint main() {\n    try {\n        throw "Error";\n    } catch(const char* msg) {\n        cout<<msg;\n    }\n}`,
                "hint1": "Compare the type thrown with the type caught.",
                "hint2": "The throw and catch types should match."
            },
            {
                "id": 9,
                "title": "Vector STL",
                "question": "Fix method used to append elements to standard vectors.",
                "incorrect": `#include<iostream>\n#include<vector>\nusing namespace std;\nint main() {\n    vector<int> v;\n    v.push(10);\n}`,
                "correct": `#include<iostream>\n#include<vector>\nusing namespace std;\nint main() {\n    vector<int> v;\n    v.push_back(10);\n}`,
                "hint1": "Check the correct function used to insert elements into a vector.",
                "hint2": "Verify the STL function name."
            },
            {
                "id": 10,
                "title": "Function Template",
                "question": "Complete the templates maximum function syntax body.",
                "incorrect": `#include<iostream>\nusing namespace std;\ntemplate<class T>\nT maximum(T a,T b) {\n    if(a>b) return a;\n    else {\n        return \n    }\n}`,
                "correct": `#include<iostream>\nusing namespace std;\ntemplate<class T>\nT maximum(T a,T b) {\n    if(a>b) return a;\n    else {\n        return b;\n    }\n}`,
                "hint1": "The template argument and function arguments should be compatible.",
                "hint2": "Check the data types passed to the template function."
            }
        ],
        "interviews": [
            {"q": "What are the four pillars of OOP in C++?", "a": "Encapsulation (wrapping data and functions into classes), Abstraction (hiding complex internal details), Inheritance (reusing characteristics of parent classes), and Polymorphism (allowing one interface to behave differently based on data types)."},
            {"q": "What is the difference between a pointer and a reference in C++?", "a": "A pointer holds a memory address, can be re-assigned, and can be null. A reference is an alias to an existing variable, cannot be re-assigned, and must be initialized when created."},
            {"q": "What is a constructor and destructor?", "a": "A constructor is a special member function called automatically when an object is created to initialize its values. A destructor is called automatically when an object goes out of scope to release resources."},
            {"q": "What is the difference between function overloading and function overriding?", "a": "Overloading occurs when multiple functions have the same name but different signatures within the same scope. Overriding occurs when a base class function is redefined in a derived class with identical signatures."},
            {"q": "What is a virtual function and why is it used?", "a": "A virtual function is a member function declared in a base class that is redefined in a derived class. It ensures that the correct function is called for an object, regardless of the pointer type used for the function call (runtime polymorphism)."},
            {"q": "What is the difference between stack memory and heap memory?", "a": "Stack allocation is fast, automatic, managed in a LIFO order, and has limited size. Heap allocation is dynamic (using 'new'), larger, slower, and requires manual cleanup (using 'delete')."},
            {"q": "Explain the difference between shallow copy and deep copy.", "a": "A shallow copy copies object member values directly; if variables are pointers, both copies point to the same memory. A deep copy allocates new memory and copies the actual values, ensuring independent objects."},
            {"q": "What are smart pointers in C++?", "a": "Smart pointers are wrapper classes around raw pointers that automate memory management. unique_ptr owns memory exclusively. shared_ptr maintains reference counts to share ownership. weak_ptr references memory without increasing counts, preventing cycles."},
            {"q": "What is the difference between new/delete and malloc/free?", "a": "new allocates memory and calls constructors. delete calls destructors and frees memory. malloc() and free() only allocate and release raw memory blocks without object lifecycle handling."},
            {"q": "Explain inheritance in C++ and its types.", "a": "Inheritance allows a child class to inherit properties of a parent class. Types include Single, Multiple (inheriting from more than one class), Multilevel, Hierarchical, and Hybrid inheritance."}
        ]
    },

    // ==========================================
    // JAVA LANGUAGE CHALLENGES
    // ==========================================
    "Java": {
        "easy": [
            {
                "id": 1,
                "title": "Missing Semicolon",
                "question": "Fix the missing semicolon in the println statement.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        System.out.println("Hello World")\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        System.out.println("Hello World");\n    }\n}`,
                "hint1": "Every Java statement must end with a special punctuation mark.",
                "hint2": "Check the println() statement carefully."
            },
            {
                "id": 2,
                "title": "Wrong Data Type",
                "question": "Fix the variable data type to store the string 'Vedant' correctly.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        int name = "Vedant";\n        System.out.println(name);\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        String name = "Vedant";\n        System.out.println(name);\n    }\n}`,
                "hint1": "The variable type should match the value being stored.",
                "hint2": "Text values use a different data type than integers."
            },
            {
                "id": 3,
                "title": "Variable Not Declared",
                "question": "Declare the integer variable 'number' before using it.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        number = 25;\n        System.out.println(number);\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        int number = 25;\n        System.out.println(number);\n    }\n}`,
                "hint1": "Variables must be declared before they are used.",
                "hint2": "Specify the data type of number."
            },
            {
                "id": 4,
                "title": "Wrong Class Name",
                "question": "Correct the public class name to match the file name: Test.java.",
                "incorrect": `public class Demo {\n    public static void main(String[] args) {\n        System.out.println("Java");\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        System.out.println("Java");\n    }\n}`,
                "hint1": "The file name and public class name must be the same.",
                "hint2": "Rename the class to Test."
            },
            {
                "id": 5,
                "title": "Missing Import",
                "question": "Import the Scanner utility class at the top of the file.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int age = sc.nextInt();\n    }\n}`,
                "correct": `import java.util.Scanner;\npublic class Test {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int age = sc.nextInt();\n    }\n}`,
                "hint1": "Scanner belongs to a Java package.",
                "hint2": "Import the required package before the class."
            },
            {
                "id": 6,
                "title": "Wrong Method Name",
                "question": "Fix case sensitivity error on System object call.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        system.out.println("Welcome");\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        System.out.println("Welcome");\n    }\n}`,
                "hint1": "Java is case-sensitive.",
                "hint2": "Check the spelling of System."
            },
            {
                "id": 7,
                "title": "Assignment vs Comparison",
                "question": "Fix logic expression. Compare 'a' with 10 instead of assigning it.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        int a = 10;\n        if (a = 10) {\n            System.out.println("Equal");\n        }\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        int a = 10;\n        if (a == 10) {\n            System.out.println("Equal");\n        }\n    }\n}`,
                "hint1": "There is a difference between assigning a value and comparing values.",
                "hint2": "Use the correct comparison operator."
            },
            {
                "id": 8,
                "title": "Infinite Loop",
                "question": "Correct the increment controller inside the loop declarations.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i--) {\n            System.out.println(i);\n        }\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            System.out.println(i);\n        }\n    }\n}`,
                "hint1": "Check whether the loop variable is moving in the correct direction.",
                "hint2": "The loop should eventually stop."
            },
            {
                "id": 9,
                "title": "Missing Closing Brace",
                "question": "Add the missing closing brace to end main function.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        if (10 > 5) {\n            System.out.println("True");\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        if (10 > 5) {\n            System.out.println("True");\n        }\n    }\n}`,
                "hint1": "Every opening { needs a matching closing }.",
                "hint2": "Count the braces from top to bottom."
            },
            {
                "id": 10,
                "title": "Division by Zero",
                "question": "Fix the arithmetic logic. Set variable 'b' to a non-zero value.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        int a = 20;\n        int b = 0;\n        System.out.println(a / b);\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        int a = 20;\n        int b = 2;\n        System.out.println(a / b);\n    }\n}`,
                "hint1": "Look at the value of the denominator (b).",
                "hint2": "A program cannot divide by zero."
            }
        ],
        "medium": [
            {
                "id": 1,
                "title": "String Comparison Error",
                "question": "Use standard string value comparison library methods.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        String name = "Java";\n        if (name == "Java") {\n            System.out.println("Matched");\n        }\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        String name = "Java";\n        if (name.equals("Java")) {\n            System.out.println("Matched");\n        }\n    }\n}`,
                "hint1": "== does not compare the contents of two strings.",
                "hint2": "Java provides a method specifically for comparing string values."
            },
            {
                "id": 2,
                "title": "Array Index Out of Bounds",
                "question": "Correct arrays loop bounds checks to prevent out of bounds exceptions.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        int[] arr = {10, 20, 30, 40};\n        for (int i = 0; i <= arr.length; i++) {\n            System.out.println(arr[i]);\n        }\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        int[] arr = {10, 20, 30, 40};\n        for (int i = 0; i < arr.length; i++) {\n            System.out.println(arr[i]);\n        }\n    }\n}`,
                "hint1": "Array indexes start from 0.",
                "hint2": "The last valid index is one less than the array length."
            },
            {
                "id": 3,
                "title": "Integer Division",
                "question": "Ensure decimal fractions output values by casting integer types.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n       int a = 5;\n        int b = 2;\n        double result = a / b;\n        System.out.println(result);\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n       int a = 5;\n        int b = 2;\n        double result = (double) a / b;\n        System.out.println(result);\n    }\n}`,
                "hint1": "Both operands are integers.",
                "hint2": "Convert one value to a decimal type before dividing."
            },
            {
                "id": 4,
                "title": "Scanner Input Problem",
                "question": "Consume remaining newline before reading String input.",
                "incorrect": `import java.util.Scanner;\npublic class Test {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int age = sc.nextInt();\n        String name = sc.nextLine();\n    }\n}`,
                "correct": `import java.util.Scanner;\npublic class Test {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int age = sc.nextInt();\n        sc.nextLine();\n        String name = sc.nextLine();\n    }\n}`,
                "hint1": "nextInt() leaves something in the input buffer.",
                "hint2": "Read the remaining newline before reading the string."
            },
            {
                "id": 5,
                "title": "Null Pointer Exception",
                "question": "Initialize string instance variable with a non-null object before calling length.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        String name = null;\n        System.out.println(name.length());\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        String name = "";\n        System.out.println(name.length());\n    }\n}`,
                "hint1": "The object has not been created.",
                "hint2": "Check whether the reference contains a value before using it."
            },
            {
                "id": 6,
                "title": "Wrong Loop Condition",
                "question": "Increment variables inside while block to prevent infinite execution loop.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n      int i = 1;\n        while (i <= 10) {\n            System.out.println(i);\n        }\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n      int i = 1;\n        while (i <= 10) {\n            System.out.println(i);\n            i++;\n        }\n    }\n}`,
                "hint1": "The loop variable never changes.",
                "hint2": "Update the value of i inside the loop."
            },
            {
                "id": 7,
                "title": "Uninitialized Variable",
                "question": "Initialize sum variable before calculating final values.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        int sum;\n        sum = sum + 10;\n        System.out.println(sum);\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        int sum = 0;\n        sum = sum + 10;\n        System.out.println(sum);\n    }\n}`,
                "hint1": "Local variables must have a value before use.",
                "hint2": "Assign an initial value to sum."
            },
            {
                "id": 8,
                "title": "Wrong Method Call",
                "question": "Fix wrong method names. Call display function.",
                "incorrect": `public class Test {\n    static void display() {\n        System.out.println("Hello");\n    }\n    public static void main(String[] args) {\n      show();\n    }\n}`,
                "correct": `public class Test {\n    static void display() {\n        System.out.println("Hello");\n    }\n    public static void main(String[] args) {\n      display();\n    }\n}`,
                "hint1": "The method name in the call should match the method definition.",
                "hint2": "Check the spelling of the method."
            },
            {
                "id": 9,
                "title": "Character vs String",
                "question": "Fix character assignments variables using single quotes instead of double quotes.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        char ch = "A";\n        System.out.println(ch);\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        char ch = 'A';\n        System.out.println(ch);\n    }\n}`,
                "hint1": "A char stores only one character.",
                "hint2": "Character literals and string literals use different quotation marks."
            },
            {
                "id": 10,
                "title": "Wrong Return Type",
                "question": "Add return statement to matches return type of integer.",
                "incorrect": `public class Test {\n    static int square(int n) {\n        System.out.println(n * n);\n    }\n    public static void main(String[] args) {\n       System.out.println(square(5));\n    }\n}`,
                "correct": `public class Test {\n    static int square(int n) {\n        return n * n;\n    }\n    public static void main(String[] args) {\n       System.out.println(square(5));\n    }\n}`,
                "hint1": "A method with return type int must return an integer value.",
                "hint2": "Either return the calculated value or change the method type."
            }
        ],
        "hard": [
            {
                "id": 1,
                "title": "Concurrent Modification Exception",
                "question": "Avoid modifying collections directly inside for-each loop iterations.",
                "incorrect": `import java.util.ArrayList;\npublic class Test {\n    public static void main(String[] args) {\n        ArrayList<Integer> list = new ArrayList<>();\n        list.add(10);\n        list.add(20);\n        for (Integer num : list) {\n            if (num == 20) list.remove(num);\n        }\n    }\n}`,
                "correct": `import java.util.ArrayList;\nimport java.util.Iterator;\npublic class Test {\n    public static void main(String[] args) {\n        ArrayList<Integer> list = new ArrayList<>();\n        list.add(10);\n        list.add(20);\n        Iterator<Integer> it = list.iterator();\n        while(it.hasNext()) {\n            if(it.next() == 20) it.remove();\n        }\n    }\n}`,
                "hint1": "You should not modify a collection while iterating over it using a for-each loop.",
                "hint2": "Use an Iterator or remove elements after the loop."
            },
            {
                "id": 2,
                "title": "String Index Out of Bounds",
                "question": "Correct string loops limit index parameter checks.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        String str = "Java";\n        for (int i = 0; i <= str.length(); i++) {\n            System.out.print(str.charAt(i));\n        }\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        String str = "Java";\n        for (int i = 0; i < str.length(); i++) {\n            System.out.print(str.charAt(i));\n        }\n    }\n}`,
                "hint1": "The last valid index is one less than the string length.",
                "hint2": "Check the loop condition carefully."
            },
            {
                "id": 3,
                "title": "Stack Overflow Error",
                "question": "Add base boundary stopping conditions to prevent infinite recursive calls.",
                "incorrect": `public class Test {\n    static void display(int count) {\n        System.out.println("Hello");\n        display(count + 1);\n    }\n}`,
                "correct": `public class Test {\n    static void display(int count) {\n        if(count > 5) return;\n        System.out.println("Hello");\n        display(count + 1);\n    }\n}`,
                "hint1": "Every recursive method needs a stopping condition.",
                "hint2": "Without a base case, the method calls itself forever."
            },
            {
                "id": 4,
                "title": "Array Copy Error",
                "question": "Verify sizes of copy arrays allocations variables.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        int[] a = {1,2,3,4,5};\n        int[] b = new int[3];\n        System.arraycopy(a,0,b,0,5);\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        int[] a = {1,2,3,4,5};\n        int[] b = new int[5];\n        System.arraycopy(a,0,b,0,5);\n    }\n}`,
                "hint1": "The destination array must be large enough.",
                "hint2": "Check the number of elements being copied."
            },
            {
                "id": 5,
                "title": "Incorrect equals() Method",
                "question": "Override equals method for contents checking.",
                "incorrect": `class Student {\n    int id;\n    Student(int id){ this.id=id; }\n}\npublic class Test {\n    public static void main(String[] args){\n        Student s1=new Student(1);\n        Student s2=new Student(1);\n        System.out.println(s1.equals(s2));\n    }\n}`,
                "correct": `class Student {\n    int id;\n    Student(int id){ this.id=id; }\n    @Override\n    public boolean equals(Object obj) {\n        if(obj instanceof Student) return this.id == ((Student)obj).id;\n        return false;\n    }\n}`,
                "hint1": "Objects compare references by default.",
                "hint2": "Override the appropriate method for content comparison."
            },
            {
                "id": 6,
                "title": "Class Cast Exception",
                "question": "Avoid invalid casting parameters variables formats.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n       Object obj = "Java";\n        Integer num = (Integer) obj;\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n       Object obj = "Java";\n        String num = (String) obj;\n    }\n}`,
                "hint1": "An object can only be cast to its actual type or a compatible type.",
                "hint2": "Check what type obj actually stores."
            },
            {
                "id": 7,
                "title": "Number Format Exception",
                "question": "Avoid conversion parsing on non-numeric value strings.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        String value = "12A";\n        int num = Integer.parseInt(value);\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        String value = "12";\n        int num = Integer.parseInt(value);\n    }\n}`,
                "hint1": "Only numeric strings can be converted to integers.",
                "hint2": "Validate the input before parsing."
            },
            {
                "id": 8,
                "title": "Unreachable Code",
                "question": "Avoid placing statements after return operations lines.",
                "incorrect": `public class Test {\n    public static void main(String[] args) {\n        System.out.println("Start");\n        return;\n        System.out.println("End");\n    }\n}`,
                "correct": `public class Test {\n    public static void main(String[] args) {\n        System.out.println("Start");\n        return;\n    }\n}`,
                "hint1": "Statements after return are never executed.",
                "hint2": "Move or remove the unreachable statement."
            },
            {
                "id": 9,
                "title": "Static vs Non-Static Error",
                "question": "Change caller functions definitions to static types parameters.",
                "incorrect": `public class Test {\n    void display() {\n        System.out.println("Hello");\n    }\n    public static void main(String[] args) {\n        display();\n    }\n}`,
                "correct": `public class Test {\n    static void display() {\n        System.out.println("Hello");\n    }\n    public static void main(String[] args) {\n        display();\n    }\n}`,
                "hint1": "A static method cannot directly call a non-static method.",
                "hint2": "Create an object or make the method static."
            },
            {
                "id": 10,
                "title": "Multiple Errors",
                "question": "Fix denominator divisor values and array loop boundaries.",
                "incorrect": `public class Test {\n   public static void main(String[] args) {\n        int arr[] = new int[5];\n        for(int i=0;i<=arr.length;i++) arr[i]=i;\n        System.out.println(arr[0]/0);\n    }\n}`,
                "correct": `public class Test {\n   public static void main(String[] args) {\n        int arr[] = new int[5];\n        for(int i=0;i<arr.length;i++) arr[i]=i;\n        System.out.println(arr[0]/2);\n    }\n}`,
                "hint1": "There is more than one error in this program.",
                "hint2": "Check both the array loop boundaries and the arithmetic operation at the end."
            }
        ],
        "interviews": [
            {"q": "What is inheritance?", "a": "Inheritance is a mechanism in Java where one class acquires the properties (fields and methods) of another class. It helps achieve code reusability (uses 'extends' keyword)."},
            {"q": "What is encapsulation and why is it important?", "a": "Encapsulation is wrapping variables and methods into a single unit (class) and making fields private while exposing public getters and setters. It protects data from unauthorized access and direct modifications."},
            {"q": "What is abstraction and how is it implemented?", "a": "Abstraction is hiding complex implementation details while showing only essential features. It is implemented using Abstract Classes (0-100% abstraction) and Interfaces (100% abstraction)."},
            {"q": "What is an interface? How is it different from an abstract class?", "a": "An interface is a contract that only contains abstract methods. Unlike abstract classes, interfaces support multiple inheritance, cannot have instance fields, and cannot have constructors."},
            {"q": "Why are strings immutable in Java?", "a": "Strings are immutable for security (database/network parameters), performance (caching in the string pool), and thread safety (cannot be altered by concurrent processes)."},
            {"q": "What is the purpose of the static keyword?", "a": "The static keyword indicates that a member belongs to the class itself rather than instances of the class. It is shared across all objects and can be accessed without creating instances."},
            {"q": "Can the main() method be overloaded?", "a": "Yes, main() can be overloaded, but the JVM will only execute the standard signature: 'public static void main(String[] args)' as the entry point."},
            {"q": "What is a constructor? What are its types?", "a": "A constructor is a block of code similar to a method called to initialize objects. Types include Default constructor (no args) and Parameterized constructor."},
            {"q": "What is the difference between break, continue, and return?", "a": "break terminates loop execution. continue skips the current iteration and jumps to the next. return exits the current method block and returns a value."},
            {"q": "What is the difference between HashMap and HashSet?", "a": "HashMap stores key-value pairs (allows duplicate values but unique keys). HashSet stores unique elements and uses HashMap internally to implement its unique checks."}
        ]
    },

    // ==========================================
    // PYTHON LANGUAGE CHALLENGES
    // ==========================================
    "Python": {
        "easy": [
            {
                "id": 1,
                "title": "Hello World",
                "question": "Fix the missing closing quote inside print function.",
                "incorrect": `print("Hello World'`,
                "correct": `print("Hello World")`,
                "hint1": "Closing quotation mark is missing.",
                "hint2": "Strings must start and end with the same quote character."
            },
            {
                "id": 2,
                "title": "Addition of Two Numbers",
                "question": "Convert inputs strings into integers before addition.",
                "incorrect": `a = input("Enter first number: ")\nb = input("Enter second number: ")\nprint("Sum =", a + b)`,
                "correct": `a = int(input("Enter first number: "))\nb = int(input("Enter second number: "))\nprint("Sum =", a + b)`,
                "hint1": "input() returns a string.",
                "hint2": "Convert the values into integers."
            },
            {
                "id": 3,
                "title": "Even or Odd",
                "question": "Add missing colon separator and fix assignment operator inside condition checks.",
                "incorrect": `num = int(input("Enter number: "))\nif num % 2 = 0:\n    print("Even")\nelse\n    print("Odd")`,
                "correct": `num = int(input("Enter number: "))\nif num % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")`,
                "hint1": "Use == for comparison.",
                "hint2": "else needs a colon (:)."
            },
            {
                "id": 4,
                "title": "Largest of Two Numbers",
                "question": "Correct indentation spacing and add missing colon.",
                "incorrect": `a = int(input())\nb = int(input())\nif a > b\n    print(a)\nelse:\nprint(b)`,
                "correct": `a = int(input())\nb = int(input())\nif a > b:\n    print(a)\nelse:\n    print(b)`,
                "hint1": "Missing colon after if.",
                "hint2": "Fix indentation."
            },
            {
                "id": 5,
                "title": "Factorial",
                "question": "Initialize product multiplier to 1 instead of 0.",
                "incorrect": `num = int(input())\nfact = 0\nfor i in range(1, num+1):\n    fact = fact * i\nprint(fact)`,
                "correct": `num = int(input())\nfact = 1\nfor i in range(1, num+1):\n    fact = fact * i\nprint(fact)`,
                "hint1": "Factorial starts from 1, not 0.",
                "hint2": "Any value multiplied by 0 remains 0."
            },
            {
                "id": 6,
                "title": "Fibonacci Series",
                "question": "Update iteration swap variables synchronously to prevent overwriting.",
                "incorrect": `a = 0\nb = 1\nfor i in range(5):\n    print(a)\n    a = b\n    b = a + b`,
                "correct": `a = 0\nb = 1\nfor i in range(5):\n    print(a)\n    a, b = b, a + b`,
                "hint1": "Update both variables together.",
                "hint2": "Use parallel assignment to prevent losing data."
            },
            {
                "id": 7,
                "title": "Prime Number",
                "question": "Add missing colon indicator to for-else condition checks.",
                "incorrect": `num = int(input())\nfor i in range(2, num):\n    if num % i == 0:\n        print("Not Prime")\n        break\nelse\n    print("Prime")`,
                "correct": `num = int(input())\nfor i in range(2, num):\n    if num % i == 0:\n        print("Not Prime")\n        break\nelse:\n    print("Prime")`,
                "hint1": "else after for needs a colon.",
                "hint2": "Colons denote indentation block boundaries."
            },
            {
                "id": 8,
                "title": "Sum of Digits",
                "question": "Convert text inputs digits into integers to calculate sum.",
                "incorrect": `num = input()\nsum = 0\nwhile num > 0:\n    sum = sum + num % 10\n    num = num // 10\nprint(sum)`,
                "correct": `num = int(input())\nsum = 0\nwhile num > 0:\n    sum = sum + num % 10\n    num = num // 10\nprint(sum)`,
                "hint1": "Convert the input into an integer.",
                "hint2": "Strings do not support modulus operations."
            },
            {
                "id": 9,
                "title": "Reverse a Number",
                "question": "Add missing colon terminator to while loops control declarations.",
                "incorrect": `num = int(input())\nrev = 0\nwhile num > 0\n    digit = num % 10\n    rev = rev * 10 + digit\n    num = num // 10\nprint(rev)`,
                "correct": `num = int(input())\nrev = 0\nwhile num > 0:\n    digit = num % 10\n    rev = rev * 10 + digit\n    num = num // 10\nprint(rev)`,
                "hint1": "Missing colon after while.",
                "hint2": "A loop header requires a colon."
            },
            {
                "id": 10,
                "title": "Maximum in List",
                "question": "Add missing colon to loop definitions.",
                "incorrect": `numbers = [10, 5, 30, 25]\nmaximum = numbers[0]\nfor i in numbers\n    if i > maximum:\n        maximum = i\nprint(maximum)`,
                "correct": `numbers = [10, 5, 30, 25]\nmaximum = numbers[0]\nfor i in numbers:\n    if i > maximum:\n        maximum = i\nprint(maximum)`,
                "hint1": "Missing colon after for.",
                "hint2": "For statement parameters terminate with a colon."
            }
        ],
        "medium": [
            {
                "id": 1,
                "title": "Check Palindrome String",
                "question": "Use slicing index ranges to compare reverse string parameters.",
                "incorrect": `text = input("Enter text: ")\nif text == text.reverse():\n    print("Palindrome")`,
                "correct": `text = input("Enter text: ")\nif text == text[::-1]:\n    print("Palindrome")`,
                "hint1": "Strings do not have a reverse() method.",
                "hint2": "Use slicing [::-1] to reverse strings."
            },
            {
                "id": 2,
                "title": "Count Vowels",
                "question": "Add missing block colon separator to loop header.",
                "incorrect": `text = input("Enter text: ")\ncount = 0\nfor ch in text\n    if ch in "aeiou":\n        count += 1\nprint(count)`,
                "correct": `text = input("Enter text: ")\ncount = 0\nfor ch in text:\n    if ch in "aeiou":\n        count += 1\nprint(count)`,
                "hint1": "Missing colon after the for loop.",
                "hint2": "Use a colon at the end of loop statements."
            },
            {
                "id": 3,
                "title": "Find Largest Number in List",
                "question": "Add missing colon to conditional statement inside loop.",
                "incorrect": `numbers = [12, 45, 7, 89, 34]\nlargest = numbers[0]\nfor n in numbers:\n    if largest < n\n        largest = n\nprint(largest)`,
                "correct": `numbers = [12, 45, 7, 89, 34]\nlargest = numbers[0]\nfor n in numbers:\n    if largest < n:\n        largest = n\nprint(largest)`,
                "hint1": "Missing colon after if condition.",
                "hint2": "Initialize largest with the first list element."
            },
            {
                "id": 4,
                "title": "Calculator Function",
                "question": "Add colon terminator to custom function declarations.",
                "incorrect": `def add(a, b)\n    return a + b\nprint(add(10, 20))`,
                "correct": `def add(a, b):\n    return a + b\nprint(add(10, 20))`,
                "hint1": "Function definition needs a colon.",
                "hint2": "Parameters close with a colon."
            },
            {
                "id": 5,
                "title": "Dictionary Lookup",
                "question": "Wrap keys strings inside quotes on dictionary lookup accessors.",
                "incorrect": `student = {"name":"Rahul","age":20}\nprint(student[name])`,
                "correct": `student = {"name":"Rahul","age":20}\nprint(student["name"])`,
                "hint1": "Dictionary keys should be in quotes.",
                "hint2": "Use quotes for keys lookup."
            },
            {
                "id": 6,
                "title": "Read a File",
                "question": "Call the read method using proper functional parenthesis.",
                "incorrect": `file = open("data.txt","r")\nprint(file.read)\nfile.close()`,
                "correct": `file = open("data.txt","r")\nprint(file.read())\nfile.close()`,
                "hint1": "read is a method and must be called with ().",
                "hint2": "Executing actions requires parenthesis."
            },
            {
                "id": 7,
                "title": "Exception Handling",
                "question": "Add missing colon to except handler keyword.",
                "incorrect": `try:\n    a = 10/0\nexcept\n    print("Error")`,
                "correct": `try:\n    a = 10/0\nexcept:\n    print("Error")`,
                "hint1": "except needs a colon (:).",
                "hint2": "Errors catch blocks close with colons."
            },
            {
                "id": 8,
                "title": "Sum of List Elements",
                "question": "Correct the shorthand addition assignments parameters syntax.",
                "incorrect": `numbers = [10,20,30]\ntotal = 0\nfor i in numbers:\n    total =+ i\nprint(total)`,
                "correct": `numbers = [10,20,30]\ntotal = 0\nfor i in numbers:\n    total += i\nprint(total)`,
                "hint1": "Use += instead of =+.",
                "hint2": "Correct operator placement."
            },
            {
                "id": 9,
                "title": "Find Factorial Using Function",
                "question": "Fix range bounds limit parameters to include last number.",
                "incorrect": `def factorial(n):\n    fact = 1\n    for i in range(1,n):\n        fact *= i\n    return fact\nprint(factorial(5))`,
                "correct": `def factorial(n):\n    fact = 1\n    for i in range(1,n+1):\n        fact *= i\n    return fact\nprint(factorial(5))`,
                "hint1": "Include the last number in the range.",
                "hint2": "range(a,b) stops at b-1."
            },
            {
                "id": 10,
                "title": "Remove Duplicates",
                "question": "Add missing closing brackets to set class constructor.",
                "incorrect": `numbers = [1,2,2,3,4,4]\nunique = list(set(numbers\nprint(unique)`,
                "correct": `numbers = [1,2,2,3,4,4]\nunique = list(set(numbers))\nprint(unique)`,
                "hint1": "Closing parenthesis is missing.",
                "hint2": "Ensure brackets match."
            }
        ],
        "hard": [
            {
                "id": 1,
                "title": "Class and Object",
                "question": "Add missing colon terminator to class declarations header.",
                "incorrect": `class Student\n    def __init__(self, name):\n        self.name = name\ns = Student("Akansha")`,
                "correct": `class Student:\n    def __init__(self, name):\n        self.name = name\ns = Student("Akansha")`,
                "hint1": "A class definition must end with a colon (:).",
                "hint2": "Block headers terminate with colons."
            },
            {
                "id": 2,
                "title": "Inheritance",
                "question": "Instantiate class object using correct parenthesis parameters.",
                "incorrect": `class Animal:\n    def sound(self):\n        print("Animal Sound")\nclass Dog(Animal):\n    pass\nd = Dog\nd.sound()`,
                "correct": `class Animal:\n    def sound(self):\n        print("Animal Sound")\nclass Dog(Animal):\n    pass\nd = Dog()\nd.sound()`,
                "hint1": "Create an object using parentheses.",
                "hint2": "Dog is the class type; Dog() calls the constructor."
            },
            {
                "id": 3,
                "title": "File Writing",
                "question": "Convert integer data parameters to string before file writing.",
                "incorrect": `file = open("demo.txt","w")\nfile.write(100)\nfile.close()`,
                "correct": `file = open("demo.txt","w")\nfile.write(str(100))\nfile.close()`,
                "hint1": "write() accepts only strings.",
                "hint2": "Cast integer values using str()."
            },
            {
                "id": 4,
                "title": "Binary Search",
                "question": "Fix index range boundary limits check variables.",
                "incorrect": `arr = [2,4,6,8,10]\nkey = 8\nlow = 0\nhigh = len(arr)\nwhile low <= high:\n    mid = (low + high)//2\n    if arr[mid] == key:\n        print("Found")\n        break\n    elif arr[mid] < key:\n        low = mid + 1\n    else:\n        high = mid - 1`,
                "correct": `arr = [2,4,6,8,10]\nkey = 8\nlow = 0\nhigh = len(arr)-1\nwhile low <= high:\n    mid = (low + high)//2\n    if arr[mid] == key:\n        print("Found")\n        break\n    elif arr[mid] < key:\n        low = mid + 1\n    else:\n        high = mid - 1`,
                "hint1": "Highest index is len(arr)-1.",
                "hint2": "Prevent out of index exceptions."
            },
            {
                "id": 5,
                "title": "Lambda Function",
                "question": "Pass parameter argument to lambda functions calls.",
                "incorrect": `square = lambda x: x*x\nprint(square())`,
                "correct": `square = lambda x: x*x\nprint(square(5))`,
                "hint1": "Lambda function requires an argument.",
                "hint2": "Provide parameter values inside execution brackets."
            },
            {
                "id": 6,
                "title": "List Comprehension",
                "question": "Fix syntax checker. Use correct keyword to loop elements.",
                "incorrect": `numbers = [1,2,3,4,5]\nsquare = [x*x for x numbers]\nprint(square)`,
                "correct": `numbers = [1,2,3,4,5]\nsquare = [x*x for x in numbers]\nprint(square)`,
                "hint1": "Use the keyword in.",
                "hint2": "Check list loops parameters."
            },
            {
                "id": 7,
                "title": "Count Words in File",
                "question": "Execute split method using correct functional brackets.",
                "incorrect": `file = open("demo.txt","r")\ntext = file.read()\nwords = text.split\nprint(len(words))`,
                "correct": `file = open("demo.txt","r")\ntext = file.read()\nwords = text.split()\nprint(len(words))`,
                "hint1": "split() is a method.",
                "hint2": "Call methods using brackets."
            },
            {
                "id": 8,
                "title": "Bank Account Class",
                "question": "Access class properties using self reference prefix keywords.",
                "incorrect": `class Bank:\n    def __init__(self):\n        self.balance = 5000\n    def deposit(self, amount):\n        balance = balance + amount`,
                "correct": `class Bank:\n    def __init__(self):\n        self.balance = 5000\n    def deposit(self, amount):\n        self.balance = self.balance + amount`,
                "hint1": "Use self.balance.",
                "hint2": "Refer to object namespace parameters."
            },
            {
                "id": 9,
                "title": "Remove Duplicates and Sort",
                "question": "Convert sets to lists before calling sorting methods.",
                "incorrect": `numbers = [4,2,1,4,3,2]\nunique = set(numbers)\nunique.sort()`,
                "correct": `numbers = [4,2,1,4,3,2]\nunique = sorted(list(set(numbers)))`,
                "hint1": "set objects cannot be sorted directly.",
                "hint2": "Convert sets to sorted lists."
            },
            {
                "id": 10,
                "title": "Student Average",
                "question": "Pass array elements list to length functions.",
                "incorrect": `marks = [70,80,90]\naverage = sum(marks)/len\nprint(average)`,
                "correct": `marks = [70,80,90]\naverage = sum(marks)/len(marks)\nprint(average)`,
                "hint1": "len() needs the list as an argument.",
                "hint2": "Function arguments wrap inside parentheses."
            }
        ],
        "interviews": [
            {"q": "What is the difference between list and tuple?", "a": "Lists are mutable (can be changed, declared with square brackets '[]'). Tuples are immutable (cannot be changed once created, declared with round parentheses '()')."},
            {"q": "What is PEP 8?", "a": "PEP 8 is the official style guide for writing Python code. It provides guidelines on indentation, spacing, naming conventions, and code formatting to maximize readability."},
            {"q": "What are Python decorators?", "a": "Decorators are functions that take another function as an argument, extend or modify its behavior, and return a new function without changing the original function's code."},
            {"q": "How is memory managed in Python?", "a": "Memory is managed automatically via Python's private heap space, which holds objects and data structures. It uses an internal garbage collector that utilizes reference counting and cyclic checks to free unused memory."},
            {"q": "What is the difference between deep copy and shallow copy?", "a": "A shallow copy creates a new object but references the nested elements of the original. A deep copy recursively duplicates the outer object and all nested elements, creating completely independent copies."},
            {"q": "What are generators in Python?", "a": "Generators are functions that return iterators using the 'yield' keyword instead of 'return'. They generate values lazily on-the-fly, saving memory compared to loading complete lists into memory."},
            {"q": "What is the difference between range and xrange?", "a": "In Python 2, range() returns a list while xrange() returns a generator object. In Python 3, xrange() is deprecated and range() behaves like xrange() by default."},
            {"q": "Explain the self parameter in Python classes.", "a": "The 'self' parameter represents the specific instance of the class being operated on. It allows instance methods to access and modify the fields and attributes of that specific object."},
            {"q": "How do you handle exceptions in Python?", "a": "Exceptions are handled using 'try', 'except', 'else', and 'finally' blocks. Code that might fail goes in 'try', handling logic goes in 'except', and cleanup code goes in 'finally'."},
            {"q": "What is GIL (Global Interpreter Lock)?", "a": "The GIL is a mutex lock used in CPython to prevent multiple native threads from executing Python bytecodes at once, ensuring thread safety but limiting CPU-bound multi-threading performance."}
        ]
    },

    // ==========================================
    // HTML LANGUAGE CHALLENGES
    // ==========================================
    "HTML": {
        "easy": [
            {
                "id": 1,
                "title": "Basic HTML Structure",
                "question": "Fix the missing closing paragraph tag.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<head>\n<title>My First Page</title>\n</head>\n<body>\n<h1>Welcome to HTML</h1>\n<p>This is my first webpage.\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<head>\n<title>My First Page</title>\n</head>\n<body>\n<h1>Welcome to HTML</h1>\n<p>This is my first webpage.</p>\n</body>\n</html>`,
                "hint1": "Check if every opening tag has a closing tag.",
                "hint2": "Close the paragraph tag before closing the body."
            },
            {
                "id": 2,
                "title": "Headings",
                "question": "Correct the mismatched closing tag for the h1 heading.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<h1>Main Heading</h2>\n<h2>Sub Heading</h2>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<h1>Main Heading</h1>\n<h2>Sub Heading</h2>\n</body>\n</html>`,
                "hint1": "Compare the opening and closing heading tags.",
                "hint2": "Match h1 with h1."
            },
            {
                "id": 3,
                "title": "Paragraph",
                "question": "Add the missing closing bracket to the paragraph tag.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<p>HTML stands for Hyper Text Markup Language</p\n<h2>Learning HTML</h2>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<p>HTML stands for Hyper Text Markup Language</p>\n<h2>Learning HTML</h2>\n</body>\n</html>`,
                "hint1": "One tag is missing a symbol.",
                "hint2": "All tags terminate with a > bracket."
            },
            {
                "id": 4,
                "title": "Image",
                "question": "Correct the misspelled source attribute for loading images.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<h2>My Image</h2>\n<img scr="flower.jpg" alt="Flower">\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<h2>My Image</h2>\n<img src="flower.jpg" alt="Flower">\n</body>\n</html>`,
                "hint1": "Check the attribute used for image location.",
                "hint2": "Use src instead of scr."
            },
            {
                "id": 5,
                "title": "Hyperlink",
                "question": "Correct the misspelled reference attribute for links.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<a herf="https://www.google.com">Google</a>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<a href="https://www.google.com">Google</a>\n</body>\n</html>`,
                "hint1": "Verify the hyperlink attribute name.",
                "hint2": "Use href instead of herf."
            },
            {
                "id": 6,
                "title": "Ordered List",
                "question": "Close the first list element tag correctly.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<ol>\n<li>Apple\n<li>Banana</li>\n<li>Mango</li>\n</ol>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<ol>\n<li>Apple</li>\n<li>Banana</li>\n<li>Mango</li>\n</ol>\n</body>\n</html>`,
                "hint1": "Every list item should be properly closed.",
                "hint2": "Add </li> to close the first list item."
            },
            {
                "id": 7,
                "title": "Tables",
                "question": "Fix the unclosed table row tags.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<table border="1">\n<tr>\n<th>Name</th>\n<th>Age</th>\n<tr>\n<td>John</td>\n<td>20</td>\n</table>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<table border="1">\n<tr>\n<th>Name</th>\n<th>Age</th>\n</tr>\n<tr>\n<td>John</td>\n<td>20</td>\n</tr>\n</table>\n</body>\n</html>`,
                "hint1": "Check the table row tags.",
                "hint2": "Ensure each opening tr has a closing /tr."
            },
            {
                "id": 8,
                "title": "Form",
                "question": "Add the missing closing bracket to the submit input element.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<form>\nName:\n<input type="text">\n<input type="submit"\n</form>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<form>\nName:\n<input type="text">\n<input type="submit">\n</form>\n</body>\n</html>`,
                "hint1": "One HTML tag is incomplete.",
                "hint2": "Submit input should close with a > bracket."
            },
            {
                "id": 9,
                "title": "Line Break",
                "question": "Correct the invalid closing format of the line break tag.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\nHello<br>\nWelcome</br>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\nHello<br>\nWelcome<br>\n</body>\n</html>`,
                "hint1": "<br> is a void element.",
                "hint2": "Void elements do not require closing /br tags."
            },
            {
                "id": 10,
                "title": "Complete Page",
                "question": "Close the hyperlink anchor tag correctly near the end.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<head>\n<title>Student Page</title>\n</head>\n<body>\n<h1>Student Details</h1>\n<p>Name : Rahul</p>\n<img src="student.jpg">\n<a href="https://example.com">Visit Website\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<head>\n<title>Student Page</title>\n</head>\n<body>\n<h1>Student Details</h1>\n<p>Name : Rahul</p>\n<img src="student.jpg">\n<a href="https://example.com">Visit Website</a>\n</body>\n</html>`,
                "hint1": "Look for an unclosed tag near the end.",
                "hint2": "Add </a> to close the anchor."
            }
        ],
        "medium": [
            {
                "id": 1,
                "title": "Product Section Structure",
                "question": "Close the unclosed paragraph tag.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<div>\n    <h2>Products</h2>\n    <p>Our latest products are listed below.\n</div>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<div>\n    <h2>Products</h2>\n    <p>Our latest products are listed below.</p>\n</div>\n</body>\n</html>`,
                "hint1": "One text element is not properly closed.",
                "hint2": "Add </p> at the end of the text line."
            },
            {
                "id": 2,
                "title": "Connect Labels with Inputs",
                "question": "Add standard attributes to associate labels with form inputs.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n    <label>Full Name</label>\n    <input type="text" id="fullname">\n</form>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n    <label for="fullname">Full Name</label>\n    <input type="text" id="fullname">\n</form>\n</body>\n</html>`,
                "hint1": "Improve accessibility by correctly connecting labels and inputs.",
                "hint2": "Use the 'for' attribute matching the input 'id'."
            },
            {
                "id": 3,
                "title": "Repair Student Table",
                "question": "Fix the table row wrapping structure.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<table border="1">\n<tr>\n    <th>Name</th>\n    <th>Marks</th>\n<tr>\n    <td>Rahul</td>\n    <td>90</td>\n</tr>\n</table>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<table border="1">\n<tr>\n    <th>Name</th>\n    <th>Marks</th>\n</tr>\n<tr>\n    <td>Rahul</td>\n    <td>90</td>\n</tr>\n</table>\n</body>\n</html>`,
                "hint1": "Check the table row structure.",
                "hint2": "End headers row using </tr>."
            },
            {
                "id": 4,
                "title": "Secure External Link",
                "question": "Add safety attributes when opening hyperlinks in new tabs.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<a href="https://example.com" target="_blank">\nVisit Website\n</a>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<a href="https://example.com" target="_blank" rel="noopener noreferrer">\nVisit Website\n</a>\n</body>\n</html>`,
                "hint1": "Consider security when opening links in a new tab.",
                "hint2": "Add rel='noopener noreferrer' to prevent window access hijacking."
            },
            {
                "id": 5,
                "title": "Improve Form Accessibility",
                "question": "Add label details to input fields.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n<input type="password" id="pass" required>\n<input type="submit" value="Login">\n</form>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n<label for="pass">Password</label>\n<input type="password" id="pass" required>\n<input type="submit" value="Login">\n</form>\n</body>\n</html>`,
                "hint1": "Add elements that improve accessibility for users.",
                "hint2": "Use label tags for form fields."
            },
            {
                "id": 6,
                "title": "Fix Navigation Menu",
                "question": "Add missing closing list tags in menu structure.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<nav>\n<ul>\n<li><a href="#">Home</a>\n<li><a href="#">About</a>\n</ul>\n</nav>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<nav>\n<ul>\n<li><a href="#">Home</a></li>\n<li><a href="#">About</a></li>\n</ul>\n</nav>\n</body>\n</html>`,
                "hint1": "Check the list item tag.",
                "hint2": "Close each li tag using </li>."
            },
            {
                "id": 7,
                "title": "Correct Nested Sections",
                "question": "Close nested tags in correct visual order.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<div>\n<section>\n<h2>Latest News</h2>\n</div>\n</section>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<div>\n<section>\n<h2>Latest News</h2>\n</section>\n</div>\n</body>\n</html>`,
                "hint1": "Nested elements should close in the correct order.",
                "hint2": "Close section before closing parent div."
            },
            {
                "id": 8,
                "title": "Correct Image Dimensions",
                "question": "Fix wrong unit parameters declarations in image height/width attributes.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<img src="car.jpg" width="400px" height="250px" alt="Car">\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<img src="car.jpg" width="400" height="250" alt="Car">\n</body>\n</html>`,
                "hint1": "HTML width and height attributes expect a different format.",
                "hint2": "Pass numbers without the 'px' suffix inside HTML layout attributes."
            },
            {
                "id": 9,
                "title": "Nested Ordered List",
                "question": "Wrap nested list block inside a list item structure.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<ol>\n<li>Programming\n<ul>\n<li>HTML</li>\n</ul>\n<li>JavaScript</li>\n</ol>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<ol>\n<li>Programming\n<ul>\n<li>HTML</li>\n</ul>\n</li>\n<li>JavaScript</li>\n</ol>\n</body>\n</html>`,
                "hint1": "Nested lists should be placed inside their parent list item.",
                "hint2": "Wrap child ul block inside the parent li."
            },
            {
                "id": 10,
                "title": "Form Closing Tag",
                "question": "Fix spelling mistake in form closing tag.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n<input type="email">\n<input type="submit" value="Send">\n</from>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n<input type="email">\n<input type="submit" value="Send">\n</form>\n</body>\n</html>`,
                "hint1": "Look carefully at the closing tag of the form.",
                "hint2": "Use form instead of from."
            }
        ],
        "hard": [
            {
                "id": 1,
                "title": "Semantic Page Layout",
                "question": "Nest header and semantic blocks in correct order.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<header>\n<h1>My Portfolio</h1>\n<main>\n<section>\n<h2>Projects</h2>\n</header>\n</section>\n</main>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<header>\n<h1>My Portfolio</h1>\n</header>\n<main>\n<section>\n<h2>Projects</h2>\n</section>\n</main>\n</body>\n</html>`,
                "hint1": "Semantic elements are closed in the wrong order.",
                "hint2": "Close the header before opening the main section."
            },
            {
                "id": 2,
                "title": "Accessible Registration Form",
                "question": "Connect label attributes with input tags.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n<label>Name</label>\n<input type="text" id="name">\n</form>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n<label for="name">Name</label>\n<input type="text" id="name">\n</form>\n</body>\n</html>`,
                "hint1": "Improve accessibility by correctly associating labels with their inputs.",
                "hint2": "Add the 'for' attribute matching the input 'id'."
            },
            {
                "id": 3,
                "title": "Student Marks Table",
                "question": "Close the thead container correctly.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<table border="1">\n<thead>\n<tr>\n<th>Name</th>\n<th>Marks</th>\n<tbody>\n<tr>\n<td>Priya</td>\n<td>95</td>\n</tr>\n</tbody>\n</table>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<table border="1">\n<thead>\n<tr>\n<th>Name</th>\n<th>Marks</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Priya</td>\n<td>95</td>\n</tr>\n</tbody>\n</table>\n</body>\n</html>`,
                "hint1": "One table element is missing its closing tag.",
                "hint2": "Add /thead and /tr to wrap headers."
            },
            {
                "id": 4,
                "title": "Invalid HTML Nesting",
                "question": "Avoid placing block divs inside paragraph tags.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<p>\nWelcome to our website.\n<div>\nThis is important information.\n</div>\n</p>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<div>\nWelcome to our website.\n<div>\nThis is important information.\n</div>\n</div>\n</body>\n</html>`,
                "hint1": "Some HTML elements cannot be placed inside a paragraph.",
                "hint2": "Replace outer p tags with div containers."
            },
            {
                "id": 5,
                "title": "Improve Contact Form",
                "question": "Add labels to inputs to improve accessibility.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n<input type="text" id="nm" placeholder="Your Name">\n</form>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n<label for="nm">Your Name</label>\n<input type="text" id="nm" placeholder="Your Name">\n</form>\n</body>\n</html>`,
                "hint1": "The form works, but it can be made more accessible.",
                "hint2": "Wrap and associate fields with labels."
            },
            {
                "id": 6,
                "title": "Nested List Structure",
                "question": "Place child lists inside active list item nodes.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<ul>\n<li>Web Development\n<ol>\n<li>HTML</li>\n</ol>\n</ul>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<ul>\n<li>Web Development\n<ol>\n<li>HTML</li>\n</ol>\n</li>\n</ul>\n</body>\n</html>`,
                "hint1": "Nested lists should be inside the correct parent element.",
                "hint2": "Close the parent li tag AFTER the nested ol element."
            },
            {
                "id": 7,
                "title": "Complete Figure Element",
                "question": "Close semantic figcaption container tags correctly.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<figure>\n<img src="mountain.jpg" alt="Mountain">\n<figcaption>Beautiful Mountain\n</figure>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<figure>\n<img src="mountain.jpg" alt="Mountain">\n<figcaption>Beautiful Mountain</figcaption>\n</figure>\n</body>\n</html>`,
                "hint1": "One semantic element is not properly closed.",
                "hint2": "Add </figcaption> to close the caption."
            },
            {
                "id": 8,
                "title": "Button and Link Structure",
                "question": "Style links using CSS instead of nesting buttons inside anchors.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<a href="contact.html">\n<button>Contact Us</button>\n</a>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<a href="contact.html" style="display:inline-block; padding:8px 16px; background:#eee; text-decoration:none; border:1px solid #ccc;">Contact Us</a>\n</body>\n</html>`,
                "hint1": "Although some browsers allow this, there is a better HTML structure to achieve the same result.",
                "hint2": "Replace the button tag with a styled anchor link."
            },
            {
                "id": 9,
                "title": "HTML Document Structure",
                "question": "Separate head and body blocks correctly.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<head>\n<title>My Website</title>\n<body>\n<h1>Welcome</h1>\n</body>\n</head>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<head>\n<title>My Website</title>\n</head>\n<body>\n<h1>Welcome</h1>\n</body>\n</html>`,
                "hint1": "Check the placement of the <head> and <body> sections.",
                "hint2": "Close the </head> tag before opening the <body> tag."
            },
            {
                "id": 10,
                "title": "Complete Registration Form",
                "question": "Close the form tag block correctly.",
                "incorrect": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n<fieldset>\n<legend>User Registration</legend>\n<input type="text">\n</fieldset>\n<button>Register</button>\n</body>\n</html>`,
                "correct": `<!DOCTYPE html>\n<html>\n<body>\n<form>\n<fieldset>\n<legend>User Registration</legend>\n<input type="text">\n</fieldset>\n<button>Register</button>\n</form>\n</body>\n</html>`,
                "hint1": "There are multiple issues. Check for missing closing tags.",
                "hint2": "Add the missing </form> tag before the body closes."
            }
        ],
        "interviews": [
            {"q": "What is HTML and what is its role in web development?", "a": "HTML (HyperText Markup Language) is the standard markup language used to create the structure and content skeleton of webpages, defining headers, sections, paragraphs, links, and forms."},
            {"q": "What is the difference between HTML and HTML5?", "a": "HTML5 is the latest version of HTML. It introduces new semantic tags (header, footer, article, section), support for native audio/video elements, canvas for graphics, local storage capabilities, and improved form validation inputs."},
            {"q": "What are semantic HTML elements? Why are they important?", "a": "Semantic elements clearly describe their meaning to both the browser and the developer (e.g. <header>, <article>, <footer>). They are important for accessibility (screen readers) and SEO optimization."},
            {"q": "What is the difference between <div> and <span>?", "a": "<div> is a block-level element that starts on a new line and takes up the full width available. <span> is an inline element used to wrap small text portions and does not force new lines."},
            {"q": "What is the difference between block-level and inline elements?", "a": "Block-level elements always start on a new line and stretch out to fill the container's width (e.g. <p>, <div>, <h1>). Inline elements only take up as much width as necessary and do not start on new lines (e.g. <a>, <strong>, <img>)."},
            {"q": "What is the purpose of the <!DOCTYPE html> declaration?", "a": "The <!DOCTYPE html> declaration tells the web browser that the document is written in HTML5. It ensures the page renders correctly in standard standards-compliant mode across different browsers."},
            {"q": "What is the difference between id and class attributes?", "a": "The 'id' attribute must be unique within an HTML page and is used to target a single specific element. The 'class' attribute can be shared by multiple elements, allowing styles or JS scripts to target them collectively."},
            {"q": "What are HTML forms? Explain commonly used form inputs.", "a": "Forms are container components used to collect user inputs. Commonly used elements include <input> (with types like text, email, password, submit), <textarea> for multi-line inputs, and <select> for dropdown option menus."},
            {"q": "What is the difference between <strong> and <b>, and between <em> and <i>?", "a": "<strong> and <em> add semantic importance and emphasis to text (affecting screen readers). <b> and <i> only apply visual formatting (bold and italic) without adding extra semantic weight."},
            {"q": "How can you improve accessibility and SEO using HTML?", "a": "By using semantic elements, providing descriptive 'alt' attributes on images, associating labels with form inputs using 'for', setting unique descriptive title tags, and maintaining heading hierarchies (h1-h6)."}
        ]
    },

    // ==========================================
    // PHP LANGUAGE CHALLENGES
    // ==========================================
    "PHP": {
        "easy": [
            {
                "id": 1,
                "title": "Hello World",
                "question": "Fix the missing semicolon in the echo statement.",
                "incorrect": `<?php\necho "Hello, World!"\n?>`,
                "correct": `<?php\necho "Hello, World!";\n?>`,
                "hint1": "Use echo to display text.",
                "hint2": "All PHP statements terminate with a semicolon."
            },
            {
                "id": 2,
                "title": "Add Two Numbers",
                "question": "Fix the addition operator. Use '+' instead of '++'.",
                "incorrect": `<?php\n$a = 10;\n$b = 20;\n$sum = $a ++ $b;\necho "Sum = " . $sum;\n?>`,
                "correct": `<?php\n$a = 10;\n$b = 20;\n$sum = $a + $b;\necho "Sum = " . $sum;\n?>`,
                "hint1": "Store values in variables and use the + operator.",
                "hint2": "Use single addition operators."
            },
            {
                "id": 3,
                "title": "Check Even or Odd",
                "question": "Fix the comparison operator check inside the if block.",
                "incorrect": `<?php\n$num = 15;\nif ($num % 2 = 0) {\n    echo "Even Number";\n} else {\n    echo "Odd Number";\n}\n?>`,
                "correct": `<?php\n$num = 15;\nif ($num % 2 == 0) {\n    echo "Even Number";\n} else {\n    echo "Odd Number";\n}\n?>`,
                "hint1": "Use the modulus operator (%). If the remainder is 0, the number is even.",
                "hint2": "Use == to compare for equality."
            },
            {
                "id": 4,
                "title": "Find Largest Number",
                "question": "Add the missing dollar sign to variable 'a' inside the comparison line.",
                "incorrect": `<?php\n$a = 15;\n$b = 25;\nif (a > $b) {\n    echo "$a is the largest.";\n} else {\n    echo "$b is the largest.";\n}\n?>`,
                "correct": `<?php\n$a = 15;\n$b = 25;\nif ($a > $b) {\n    echo "$a is the largest.";\n} else {\n    echo "$b is the largest.";\n}\n?>`,
                "hint1": "Compare two numbers using the > operator.",
                "hint2": "All PHP variables start with a '$'."
            },
            {
                "id": 5,
                "title": "Print Numbers 1 to 10",
                "question": "Fix the loop condition limits to print up to 10.",
                "incorrect": `<?php\nfor ($i = 1; $i < 10; $i++) {\n    echo $i . "<br>";\n}\n?>`,
                "correct": `<?php\nfor ($i = 1; $i <= 10; $i++) {\n    echo $i . "<br>";\n}\n?>`,
                "hint1": "Use a for loop.",
                "hint2": "Use the <= operator."
            },
            {
                "id": 6,
                "title": "Factorial of Number",
                "question": "Initialize the factorial variable fact to 1 instead of 0.",
                "incorrect": `<?php\n$num = 5;\n$fact = 0;\nfor ($i = 1; $i <= $num; $i++) {\n    $fact = $fact * $i;\n}\necho "Factorial = " . $fact;\n?>`,
                "correct": `<?php\n$num = 5;\n$fact = 1;\nfor ($i = 1; $i <= $num; $i++) {\n    $fact = $fact * $i;\n}\necho "Factorial = " . $fact;\n?>`,
                "hint1": "Start with 1 and multiply it by every number from 1 to n.",
                "hint2": "Initializing factorials with 0 will result in 0."
            },
            {
                "id": 7,
                "title": "Reverse a String",
                "question": "Correct the string reversal function spelling.",
                "incorrect": `<?php\n$text = "PHP";\necho stringrev($text);\n?>`,
                "correct": `<?php\n$text = "PHP";\necho strrev($text);\n?>`,
                "hint1": "Use the built-in strrev() function.",
                "hint2": "Check PHP string functions catalog."
            },
            {
                "id": 8,
                "title": "Check Leap Year",
                "question": "Fix the logic checker variable. Use variable '$year'.",
                "incorrect": `<?php\n$year = 2024;\nif (($yr % 400 == 0) || ($year % 4 == 0 && $year % 100 != 0)) {\n    echo "Leap Year";\n}\n?>`,
                "correct": `<?php\n$year = 2024;\nif (($year % 400 == 0) || ($year % 4 == 0 && $year % 100 != 0)) {\n    echo "Leap Year";\n}\n?>`,
                "hint1": "A leap year is divisible by 400, or divisible by 4 but not by 100.",
                "hint2": "Check the variable spelling."
            },
            {
                "id": 9,
                "title": "Sum 1 to 10",
                "question": "Initialize variable sum before calculations loops.",
                "incorrect": `<?php\nfor ($i = 1; $i <= 10; $i++) {\n    $sum += $i;\n}\necho "Sum = " . $sum;\n?>`,
                "correct": `<?php\n$sum = 0;\nfor ($i = 1; $i <= 10; $i++) {\n    $sum += $i;\n}\necho "Sum = " . $sum;\n?>`,
                "hint1": "Use a loop and keep adding each number to a variable.",
                "hint2": "Initialize $sum to 0."
            },
            {
                "id": 10,
                "title": "Check Positive, Negative, or Zero",
                "question": "Correct elseif keyword spelling.",
                "incorrect": `<?php\n$num = -8;\nif ($num > 0) {\n    echo "Positive";\n} else if ($num < 0) {\n    echo "Negative";\n}\n?>`,
                "correct": `<?php\n$num = -8;\nif ($num > 0) {\n    echo "Positive";\n} elseif ($num < 0) {\n    echo "Negative";\n}\n?>`,
                "hint1": "Use if, elseif, and else.",
                "hint2": "elseif is a single word in PHP."
            }
        ],
        "medium": [
            {
                "id": 1,
                "title": "Check Prime Number",
                "question": "Correct divisibility range loop index.",
                "incorrect": `<?php\n$num = 17; $isPrime = true;\nfor ($i = 1; $i < $num; $i++) {\n    if ($num % $i == 0) { $isPrime = false; break; }\n}\n?>`,
                "correct": `<?php\n$num = 17; $isPrime = true;\nfor ($i = 2; $i < $num; $i++) {\n    if ($num % $i == 0) { $isPrime = false; break; }\n}\n?>`,
                "hint1": "A prime number has exactly two factors (1 and itself).",
                "hint2": "Check divisibility starting from 2."
            },
            {
                "id": 2,
                "title": "Fibonacci Series",
                "question": "Fix value assignment inside loop to shift variables sequence.",
                "incorrect": `<?php\n$n = 10; $a = 0; $b = 1;\nfor ($i = 3; $i <= $n; $i++) {\n    $c = $a + $b;\n    $a = $c;\n    $b = $c;\n}\n?>`,
                "correct": `<?php\n$n = 10; $a = 0; $b = 1;\nfor ($i = 3; $i <= $n; $i++) {\n    $c = $a + $b;\n    $a = $b;\n    $b = $c;\n}\n?>`,
                "hint1": "Each new number is the sum of the previous two numbers.",
                "hint2": "Assign $b's old value to $a, and $c's value to $b."
            },
            {
                "id": 3,
                "title": "Reverse a Number",
                "question": "Cast output of number division to integer types.",
                "incorrect": `<?php\n$num = 1234; $reverse = 0;\nwhile ($num > 0) {\n    $digit = $num % 10;\n    $reverse = $reverse * 10 + $digit;\n    $num = $num / 10;\n}\n?>`,
                "correct": `<?php\n$num = 1234; $reverse = 0;\nwhile ($num > 0) {\n    $digit = $num % 10;\n    $reverse = $reverse * 10 + $digit;\n    $num = (int)($num / 10);\n}\n?>`,
                "hint1": "Use % 10 to get the last digit and / 10 to remove it.",
                "hint2": "Cast dividing operations using (int)."
            },
            {
                "id": 4,
                "title": "Check Palindrome Number",
                "question": "Compare original number against reversed values correctly.",
                "incorrect": `<?php\n$num = 121; $temp = $num; $reverse = 0;\nwhile ($temp > 0) {\n    $reverse = $reverse * 10 + ($temp % 10);\n    $temp = (int)($temp / 10);\n}\nif ($temp == $reverse) echo "Palindrome";\n?>`,
                "correct": `<?php\n$num = 121; $temp = $num; $reverse = 0;\nwhile ($temp > 0) {\n    $reverse = $reverse * 10 + ($temp % 10);\n    $temp = (int)($temp / 10);\n}\nif ($num == $reverse) echo "Palindrome";\n?>`,
                "hint1": "Reverse the number and compare it with the original.",
                "hint2": "$temp becomes 0 after loops terminate. Use $num."
            },
            {
                "id": 5,
                "title": "Find Maximum in Array",
                "question": "Compare array elements using loop values variable correctly.",
                "incorrect": `<?php\n$arr = array(10, 45, 22, 67);\n$max = $arr[0];\nforeach ($arr as $value) {\n    if ($max > $max) $max = $value;\n}\n?>`,
                "correct": `<?php\n$arr = array(10, 45, 22, 67);\n$max = $arr[0];\nforeach ($arr as $value) {\n    if ($value > $max) $max = $value;\n}\n?>`,
                "hint1": "Assume the first element is the largest, then compare the rest.",
                "hint2": "Compare $value with $max."
            },
            {
                "id": 6,
                "title": "Count Vowels",
                "question": "Convert characters to lowercase before checking matching vowels.",
                "incorrect": `<?php\n$str = "Programming"; $count = 0;\nfor ($i = 0; $i < strlen($str); $i++) {\n    $ch = $str[$i];\n    if ($ch == 'a' || $ch == 'e') $count++;\n}\n?>`,
                "correct": `<?php\n$str = "Programming"; $count = 0;\nfor ($i = 0; $i < strlen($str); $i++) {\n    $ch = strtolower($str[$i]);\n    if ($ch == 'a' || $ch == 'e' || $ch == 'i' || $ch == 'o' || $ch == 'u') $count++;\n}\n?>`,
                "hint1": "Check each character against a, e, i, o, u.",
                "hint2": "Use strtolower() to handle uppercase inputs."
            },
            {
                "id": 7,
                "title": "Sort an Array",
                "question": "Correct sorting function name call.",
                "incorrect": `<?php\n$arr = array(50, 10, 30);\narraysort($arr);\n?>`,
                "correct": `<?php\n$arr = array(50, 10, 30);\nsort($arr);\n?>`,
                "hint1": "Use PHP's built-in sort() function.",
                "hint2": "sort() alters arrays in-place."
            },
            {
                "id": 8,
                "title": "Multiplication Table",
                "question": "Add missing semicolon in echo statement.",
                "incorrect": `<?php\n$num = 7;\nfor ($i = 1; $i <= 10; $i++) {\n    echo "$num x $i = " . ($num * $i) . "<br>"\n}\n?>`,
                "correct": `<?php\n$num = 7;\nfor ($i = 1; $i <= 10; $i++) {\n    echo "$num x $i = " . ($num * $i) . "<br>";\n}\n?>`,
                "hint1": "Use a for loop from 1 to 10.",
                "hint2": "All output lines terminate with a semicolon."
            },
            {
                "id": 9,
                "title": "Count Words in String",
                "question": "Correct word count built-in function spelling.",
                "incorrect": `<?php\n$str = "PHP is easy";\necho word_count($str);\n?>`,
                "correct": `<?php\n$str = "PHP is easy";\necho str_word_count($str);\n?>`,
                "hint1": "Use the built-in str_word_count() function.",
                "hint2": "Check string utilities catalog."
            },
            {
                "id": 10,
                "title": "Search an Element",
                "question": "Add break statement once element is found to terminate loop.",
                "incorrect": `<?php\n$arr = array(10, 20, 30);\n$search = 20; $found = false;\nforeach ($arr as $val) {\n    if ($val == $search) { $found = true; }\n}\n?>`,
                "correct": `<?php\n$arr = array(10, 20, 30);\n$search = 20; $found = false;\nforeach ($arr as $val) {\n    if ($val == $search) { $found = true; break; }\n}\n?>`,
                "hint1": "Loop through the array and compare each element.",
                "hint2": "Stop iteration immediately when element is matched."
            }
        ],
        "hard": [
            {
                "id": 1,
                "title": "Armstrong Number Check",
                "question": "Fix initial bounds of temp variable inside loop checks.",
                "incorrect": `<?php\n$num = 153; $temp = 0; $sum = 0;\nwhile ($temp > 0) {\n    $digit = $temp % 10;\n    $sum += $digit * $digit * $digit;\n    $temp = (int)($temp / 10);\n}\n?>`,
                "correct": `<?php\n$num = 153; $temp = $num; $sum = 0;\nwhile ($temp > 0) {\n    $digit = $temp % 10;\n    $sum += $digit * $digit * $digit;\n    $temp = (int)($temp / 10);\n}\n?>`,
                "hint1": "Split each digit, cube it, add the results, and compare with the original number.",
                "hint2": "$temp must store the original number value before calculations loops."
            },
            {
                "id": 2,
                "title": "Matrix Addition",
                "question": "Fix matrix index variable brackets keys.",
                "incorrect": `<?php\n$a = [[1,2],[3,4]];\n$b = [[5,6],[7,8]];\nfor($i=0;$i<2;$i++){\n    for($j=0;$j<2;$j++){\n        echo $a[$i] + $b[$i][$j] . " ";\n    }\n}\n?>`,
                "correct": `<?php\n$a = [[1,2],[3,4]];\n$b = [[5,6],[7,8]];\nfor($i=0;$i<2;$i++){\n    for($j=0;$j<2;$j++){\n        echo $a[$i][$j] + $b[$i][$j] . " ";\n    }\n}\n?>`,
                "hint1": "Add elements at the same row and column positions.",
                "hint2": "Specify both row index and column index for both matrices."
            },
            {
                "id": 3,
                "title": "Matrix Multiplication",
                "question": "Set accumulation index initial state to 0 inside product loops.",
                "incorrect": `<?php\n$a = [[1,2],[3,4]];\n$b = [[5,6],[7,8]];\n$result = [[0,0],[0,0]];\nfor($i=0;$i<2;$i++){\n    for($j=0;$j<2;$j++){\n        for($k=0;$k<2;$k++){\n            $result[$i][$j] = $a[$i][$k] * $b[$k][$j];\n        }\n    }\n}\n?>`,
                "correct": `<?php\n$a = [[1,2],[3,4]];\n$b = [[5,6],[7,8]];\n$result = [[0,0],[0,0]];\nfor($i=0;$i<2;$i++){\n    for($j=0;$j<2;$j++){\n        for($k=0;$k<2;$k++){\n            $result[$i][$j] += $a[$i][$k] * $b[$k][$j];\n        }\n    }\n}\n?>`,
                "hint1": "Multiply rows of the first matrix with columns of the second matrix.",
                "hint2": "Accumulate values using += instead of resetting them."
            },
            {
                "id": 4,
                "title": "Bubble Sort",
                "question": "Fix comparison condition bounds check inside bubble loops.",
                "incorrect": `<?php\n$arr = [5,2,8,1]; $n = count($arr);\nfor($i=0;$i<$n-1;$i++){\n    for($j=0;$j<$n-$i-1;$j++){\n        if($arr[$j] < $arr[$j+1]){\n            $temp = $arr[$j];\n            $arr[$j] = $arr[$j+1];\n            $arr[$j+1] = $temp;\n        }\n    }\n}\n?>`,
                "correct": `<?php\n$arr = [5,2,8,1]; $n = count($arr);\nfor($i=0;$i<$n-1;$i++){\n    for($j=0;$j<$n-$i-1;$j++){\n        if($arr[$j] > $arr[$j+1]){\n            $temp = $arr[$j];\n            $arr[$j] = $arr[$j+1];\n            $arr[$j+1] = $temp;\n        }\n    }\n}\n?>`,
                "hint1": "Compare adjacent elements and swap them if they are in the wrong order.",
                "hint2": "Compare elements using the > operator for ascending sorts."
            },
            {
                "id": 5,
                "title": "Binary Search",
                "question": "Fix loop exit checks boundary parameters.",
                "incorrect": `<?php\n$arr = [10,20,30,40]; $key = 30;\n$low = 0; $high = count($arr)-1;\nwhile($low < $high){\n    $mid = (int)(($low+$high)/2);\n    if($arr[$mid] == $key) break;\n}\n?>`,
                "correct": `<?php\n$arr = [10,20,30,40]; $key = 30;\n$low = 0; $high = count($arr)-1;\nwhile($low <= $high){\n    $mid = (int)(($low+$high)/2);\n    if($arr[$mid] == $key) break;\n    elseif($arr[$mid] < $key) $low = $mid + 1;\n    else $high = $mid - 1;\n}\n?>`,
                "hint1": "The array must be sorted. Compare the middle element with the target value.",
                "hint2": "Boundary checks require <= comparisons."
            },
            {
                "id": 6,
                "title": "Decimal to Binary",
                "question": "Correct decimal conversion function name call.",
                "incorrect": `<?php\n$num = 10;\necho decimalbinary($num);\n?>`,
                "correct": `<?php\n$num = 10;\necho decbin($num);\n?>`,
                "hint1": "Repeatedly divide the number by 2 and store the remainders.",
                "hint2": "Use the built-in decbin() function."
            },
            {
                "id": 7,
                "title": "Count Character Frequency",
                "question": "Use character indexing variables when checking set states.",
                "incorrect": `<?php\n$str = "programming"; $count = [];\nfor($i=0;$i<strlen($str);$i++){\n    $ch = $str[$i];\n    if(isset($count[$i])) $count[$ch]++;\n    else $count[$ch]=1;\n}\n?>`,
                "correct": `<?php\n$str = "programming"; $count = [];\nfor($i=0;$i<strlen($str);$i++){\n    $ch = $str[$i];\n    if(isset($count[$ch])) $count[$ch]++;\n    else $count[$ch]=1;\n}\n?>`,
                "hint1": "Store the count of each character using an associative array.",
                "hint2": "Verify keys presence using $ch instead of $i."
            },
            {
                "id": 8,
                "title": "Remove Duplicate Elements",
                "question": "Correct duplicate removing function call.",
                "incorrect": `<?php\n$arr = [1,2,2,3];\n$result = array_remove_duplicates($arr);\n?>`,
                "correct": `<?php\n$arr = [1,2,2,3];\n$result = array_unique($arr);\n?>`,
                "hint1": "Use the built-in array_unique() function.",
                "hint2": "PHP unique array filters preserve unique values."
            },
            {
                "id": 9,
                "title": "Student Grade System",
                "question": "Fix comparison checks bounds to output correct grades.",
                "incorrect": `<?php\n$marks = 82;\nif($marks < 90) echo "Grade A";\nelseif($marks >= 75) echo "Grade B";\n?>`,
                "correct": `<?php\n$marks = 82;\nif($marks >= 90) echo "Grade A";\nelseif($marks >= 75) echo "Grade B";\n?>`,
                "hint1": "Use multiple if...elseif...else conditions.",
                "hint2": "Higher grades require >= checks."
            },
            {
                "id": 10,
                "title": "Login Authentication",
                "question": "Fix logic conditional checkers connecting username and password matching validation.",
                "incorrect": `<?php\n$username = "admin"; $password = "1234";\n$inputUser = "admin"; $inputPass = "1234";\nif($username == $inputUser || $password == $inputPass) echo "Login";\n?>`,
                "correct": `<?php\n$username = "admin"; $password = "1234";\n$inputUser = "admin"; $inputPass = "1234";\nif($username == $inputUser && $password == $inputPass) echo "Login Successful";\n?>`,
                "hint1": "Compare the entered username and password with the stored values.",
                "hint2": "Both credentials must match (use && operator)."
            }
        ],
        "interviews": [
            {"q": "What is PHP?", "a": "PHP (Hypertext Preprocessor) is an open-source, server-side scripting language specifically designed for web development to create dynamic and interactive webpages."},
            {"q": "What are the core features of PHP?", "a": "Core features include server-side execution, database integration support (MySQL, Oracle, etc.), session/cookie management, cross-platform compatibility, and open-source availability."},
            {"q": "What are the common data types in PHP?", "a": "Common types include Scalar types (Boolean, Integer, Float, String), Compound types (Array, Object), and Special types (Resource, NULL)."},
            {"q": "What is the difference between echo and print?", "a": "echo can output multiple strings separated by commas, is slightly faster, and has no return value. print can only output a single string and always returns 1, making it usable in expressions."},
            {"q": "What is the difference between == and ===?", "a": "'==' is the loose comparison operator (performs type-coercion, e.g. 5 == '5' is true). '===' is the strict comparison operator (checks both value and data type, e.g. 5 === '5' is false)."},
            {"q": "What is the difference between GET and POST requests?", "a": "GET appends parameters to the URL (visible, cached, bookmarked, limited data size). POST sends parameters inside the HTTP request body (hidden, secure, no size limit)."},
            {"q": "What are sessions and cookies in PHP?", "a": "Sessions store user data on the server with a unique Session ID stored on the client (temporary, secure). Cookies store user data directly on the client's browser (persistent, less secure)."},
            {"q": "What is the difference between include and require?", "a": "include imports files and, if a file is missing, generates a Warning (scripts continue execution). require imports files and, if a file is missing, generates a Fatal Error (stops script execution)."},
            {"q": "What are PHP superglobals?", "a": "Superglobals are built-in variables accessible from any scope in the script. Examples include $_GET, $_POST, $_SESSION, $_COOKIE, $_SERVER, $_ENV, and $_FILES."},
            {"q": "How do you connect PHP with a MySQL database?", "a": "Connections are created using either the MySQLi extension (procedural/OOP, MySQL-only) or PDO (PHP Data Objects - OOP database-independent layer)."}
        ]
    }
};
