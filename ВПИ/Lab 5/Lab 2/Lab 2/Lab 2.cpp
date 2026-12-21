#include <iostream>
#include <ctime>
#include <cstdlib>
using namespace std;
int main() {
	setlocale(LC_ALL, "rus");
	const int M = 5, N = 4;
	int Arr[M][N] = {};
	int sum = 0, count = 0, Kolnegative = 0;
	int i, j;
	srand(time(NULL));

	cout << "Исходная матрица" << endl;
	for (i = 0; i < M; i++) {
		for (j = 0; j < N; j++) {
			Arr[i][j] = rand() % 31 - 10;
			cout << "M[" << i << "]""[" << j << "]=" << Arr[i][j] << "\t";
		}
		cout << endl;
	}
	cout << endl;
	cout << "Результаты" << "\n";
	for (i = 0; i < M; i++) {
			sum = 0;
			count = 0;

			for (j = 0; j < N;j++)
			{ 
				if (Arr[i][j] > 0) {
					sum += Arr[i][j];
					count++;
				}
			}
			cout << " Строка " << i <<"-" << "\t";
			if (count > 0) {
				double average = double(sum) / count;
				cout << " Среднее положительное чисел: " << average << endl;
			}
			else {
				cout << "Нет положительных элементов" << endl;
			}
		}
	cout << endl;
		cout << "Результаты" << "\n";
		cout << endl;
		for (j = 0; j < N; j++) {
			Kolnegative = 0;
			for (i = 0; i < M; i++) {
				if (Arr[i][j] < 0) {
					Kolnegative++;
				}
			}

		
			cout << "Столбец " << j << "  Количество отрицательных элементов в этом столбце: " << Kolnegative << endl;
		}
		system("pause");
		return 0;
	}
