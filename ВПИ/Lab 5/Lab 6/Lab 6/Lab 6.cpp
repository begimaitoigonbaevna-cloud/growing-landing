#include <iostream>
#include <ctime>
#include <cstdlib>
using namespace std;
int main()
{
	setlocale(LC_ALL, "Russian");
	const int N = 3, M = 4;
	int A[N][M] = {}, Copy[N][M] = {};
	int temp = 0, choice = 0;
	srand(time(NULL));
	int i, j, k;
	cout << "Исходная матрица:" << endl;
	for (i = 0; i < N; i++) {
		for (j = 0; j < M; j++) {
			A[i][j] = rand() % 100;
			Copy[i][j] = A[i][j];
			cout << "A[" << i << "][" << j << "] = " << A[i][j] << "\t";
		}
		cout << endl;
	}

	do {
		for (i = 0; i < N; i++) {
			for (j = 0; j < M; j++) {
				A[i][j] = Copy[i][j];
			}
		}
		cout << "\nВыберите действие:" << endl;
		cout << "1 - Упорядочить по убыванию элементов нулевой строки (пункт а)" << endl;
		cout << "2 - Упорядочить по возрастанию элементов нулевого столбца (пункт б)" << endl;
		cout << "0 - Выход" << endl;
		cout << "Ваш выбор: ";
		cin >> choice;

		switch (choice)
		{
		case 1:
			for (k = 0; k < M - 1; k++) {
				for (j = 0; j < M - 1 - k; j++) {
					if (A[0][j] < A[0][j + 1]) {
						for (i = 0; i < N; i++) {
							temp = A[i][j];
							A[i][j] = A[i][j + 1];
							A[i][j + 1] = temp;
						}
					}
				}
			}
			break;

		case 2:
			for (k = 0; k < N - 1; k++) {
				for (i = 0; i < N - 1 - k; i++) {
					if (A[i][0] > A[i + 1][0]) {
						for (j = 0; j < M; j++) {
							temp = A[i][j];
							A[i][j] = A[i + 1][j];
							A[i + 1][j] = temp;
						}
					}
				}
			}
			break;

		case 0:
			cout << "Выход из программы." << endl;
			break;

		default:
			cout << "Ошибка: нужно ввести 1, 2 или 0!" << endl;
			break;
		}
		if (choice == 1 || choice == 2) {
			cout << "\nОтсортированная матрица:" << endl;
			for (i = 0; i < N; i++) {
				for (j = 0; j < M; j++) {
					cout << "A[" << i << "][" << j << "] = " << A[i][j] << "\t";
				}
				cout << endl;
			}
		}
	} while (choice != 0);
	system("pause");
	return 0;
}
