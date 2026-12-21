#include <iostream>
#include <ctime>
#include <cstdlib>
using namespace std;
int main()
{
	setlocale(LC_ALL, "Rus");
	const int N = 3;
	int A[N][N] = {};
	int minMain, maxMain, minSec, maxSec;
	int iMinMain, jMinMain, iMaxMain, jMaxMain, iMinSec, jMinSec, iMaxSec, jMaxSec;
	int i, j;
	double avgMain, avgSec;
	srand(time(NULL));
	cout << "Исходная матрица:" << endl;
	for (i = 0; i < N; i++)
	{
		for (j = 0; j < N; j++)
		{
			A[i][j] = rand() % 100;
			cout << "A [" << i << "][" << j << "]=" << A[i][j] << "\t";
		}
		cout << endl;
	}
	minMain = A[0][0], iMinMain = 0, jMinMain = 0;
	maxMain = A[0][0], iMaxMain = 0, jMaxMain = 0;
	minSec = A[0][N - 1], iMinSec = 0, jMinSec = N - 1;
	maxSec = A[0][N - 1], iMaxSec = 0, jMaxSec = N - 1;

	for (i = 0; i < N; i++)
	{
		for (j = 0; j < N; j++)
		{
			if (i == j)
			{
				if (A[i][j] < minMain) {
					minMain = A[i][j];
					iMinMain = i; jMinMain = j;
				}
				if (A[i][j] > maxMain) {
					maxMain = A[i][j];
					iMaxMain = i; jMaxMain = j;
				}
			}
			if (i + j == N - 1)
			{
				if (A[i][j] < minSec) {
					minSec = A[i][j];
					iMinSec = i; jMinSec = j;
				}
				if (A[i][j] > maxSec) {
					maxSec = A[i][j];
					iMaxSec = i; jMaxSec = j;
				}
			}
		}
	}
	avgMain = double(minMain + maxMain) / 2.0;
	avgSec = double(minSec + maxSec) / 2.0;
	cout << endl;
	cout << "Для главной диагонали:" << endl;
	cout << "Минимальный элемент: A[" << iMinMain << "][" << jMinMain << "] = " << minMain << endl;
	cout << "Максимальный элемент: A[" << iMaxMain << "][" << jMaxMain << "] = " << maxMain << endl;
	cout << "Среднее арифметическое max и min: " << avgMain << endl;
	cout << "----------------------" << endl;
	cout << endl;
	cout << "Для побочной диагонали:" << endl;
	cout << "Минимальный элемент: A[" << iMinSec << "][" << jMinSec << "] = " << minSec << endl;
	cout << "Максимальный элемент: A[" << iMaxSec << "][" << jMaxSec << "] = " << maxSec << endl;
	cout << "Среднее арифметическое max и min: " << avgSec << endl;

	system("pause");
	return 0;
}
