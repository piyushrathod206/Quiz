#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main()
{
    string name, rollNo;
    int score = 0;
    char answer;

    string questions[10] = {
        "Which language is used for this project?",
        "Which symbol ends a C++ statement?",
        "Which function is the starting point of C++?",
        "Which header file is used for input and output?",
        "Which data type stores whole numbers?",
        "Which operator is used for addition?",
        "Which loop executes at least once?",
        "Which keyword is used to create a class?",
        "Which statement is used for decision making?",
        "Which object is used to display output?"
    };

    string options[10][4] = {
        {"A. Python", "B. C++", "C. Java", "D. HTML"},
        {"A. .", "B. ,", "C. ;", "D. :"},
        {"A. start()", "B. main()", "C. run()", "D. begin()"},
        {"A. iostream", "B. math", "C. string", "D. stdio"},
        {"A. float", "B. char", "C. int", "D. string"},
        {"A. +", "B. -", "C. *", "D. /"},
        {"A. for", "B. while", "C. do-while", "D. if"},
        {"A. function", "B. class", "C. object", "D. define"},
        {"A. if", "B. cout", "C. return", "D. include"},
        {"A. cin", "B. cout", "C. int", "D. main"}
    };

    char correctAnswers[10] = {
        'B', 'C', 'B', 'A', 'C',
        'A', 'C', 'B', 'A', 'B'
    };

    cout << "=================================\n";
    cout << "       WELCOME TO QUIZ MASTER    \n";
    cout << "=================================\n";

    cout << "Enter Student Name: ";
    getline(cin, name);

    cout << "Enter Registration Number: ";
    getline(cin, rollNo);

    cout << "\nHello, " << name << "!\n";
    cout << "There are 10 questions.\n";
    cout << "Each correct answer carries 1 mark.\n";
    cout << "Enter A, B, C or D.\n\n";

    for (int i = 0; i < 10; i++)
    {
        cout << "\nQuestion " << i + 1 << ": ";
        cout << questions[i] << "\n";

        for (int j = 0; j < 4; j++)
        {
            cout << options[i][j] << "\n";
        }

        cout << "Your answer: ";
        cin >> answer;
        answer = toupper(answer);

        while (answer < 'A' || answer > 'D')
        {
            cout << "Invalid choice! Enter A, B, C or D: ";
            cin >> answer;
            answer = toupper(answer);
        }

        if (answer == correctAnswers[i])
        {
            cout << "Correct answer!\n";
            score++;
        }
        else
        {
            cout << "Wrong answer!\n";
            cout << "Correct answer: "
                 << correctAnswers[i] << "\n";
        }
    }

    double percentage = (score / 10.0) * 100;

    cout << "\n=================================\n";
    cout << "          QUIZ RESULT            \n";
    cout << "=================================\n";

    cout << "Student Name: " << name << "\n";
    cout << "Registration Number: " << rollNo << "\n";
    cout << "Total Questions: 10\n";
    cout << "Correct Answers: " << score << "\n";
    cout << "Wrong Answers: " << 10 - score << "\n";
    cout << "Total Marks: " << score << "/10\n";
    cout << "Percentage: " << percentage << "%\n";

    cout << "\nThank you for playing Quiz Master!\n";

    return 0;
}