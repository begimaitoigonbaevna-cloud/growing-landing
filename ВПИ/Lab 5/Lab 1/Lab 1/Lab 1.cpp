#include <iostream>
#include <ctime>
#include <cstdlib>
using namespace std;
int main() {
	setlocale(LC_ALL, "rus");
	const int N = 5, M = 4;
	int Arr[N][M] = {}, max, min, imax, jmax, imin, jmin;
	int i, j;
	srand(time(NULL));
	cout << "Исходная матрица" << endl;
	for (i = 0; i < N; i++) {
		for (j = 0; j < M; j++) {
			Arr[i][j] = rand() % 31 - 10;
			cout << "M[" << i << "]""[" << j << "]=" << Arr[i][j] << "\t";
		}
		cout << endl;
	}
	max = Arr[0][0], imax = 0, jmax = 0;
	min = Arr[0][0], imin = 0, jmin = 0;
	for (i = 0; i < N;i++) {
		for (j = 0; j < M;j++)
		{
			if (Arr[i][j] % 2 != 0 && (min % 2 == 0 || Arr[i][j] < min)) {
				min = Arr[i][j];imin = i;jmin = j;
			}
			if (Arr[i][j] % 2 == 0 && (max % 2 != 0 || Arr[i][j] > max)) {
				max = Arr[i][j];
				imax = i;jmax = j;
			}
		}
	}
	cout << "Результаты" << "\n";
	cout << "Max=Arr[" << imax << "][" << jmax << "]=" << max << endl;
	cout << "Min=Arr[" << imin << "][" << jmin << "]=" << min << endl;
	system("pause");
	return 0;
}
