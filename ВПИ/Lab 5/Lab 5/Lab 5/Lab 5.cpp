#include <iostream>
#include <ctime>
#include <cstdlib>
using namespace std;
int main()
{
	setlocale(LC_ALL, "rus");
	const int N = 4, M = 3;
	int imin = 0, imax = 0, temp = 0;
	int A[N][M] = {};
	int i, j;
	srand(time(NULL));
	for (i = 0; i < N; i++) {
		for (j = 0; j < M; j++) {
			A[i][j] = rand() % 20;
			cout << " a [" << i << "][" << j << "] = " << A[i][j] << "\t";
		}
		cout << endl;
	}
	for (j = 0; j < M; j++) {
		imin = 0;
		imax = 0;

		for (i = 0; i < N; i++) {
			if (A[i][j] < A[imin][j]) 
				imin = i;
			if (A[i][j] > A[imax][j]) 
				imax = i;
		}
		cout << "Столбец " << j << ": max = " << A[imax][j] << ", min = " << A[imin][j] << endl;
		temp = A[imin][j];
		A[imin][j] = A[imax][j];
		A[imax][j] = temp;
	}

	cout << endl;
	cout << "Преобразованная матрица: " << endl;
	for (i = 0;i < N;i++) {
		for (j = 0; j < M;j++) {
			cout << "A[" << i << "][" << j << "] = " << A[i][j] << "\t";
		}
		cout << endl;
	}
	system("pause");
	return 0;
}
