#include <iostream>
#include <ctime>
#include < cstdlib>
using namespace std;
int main() {
	setlocale(LC_ALL, "rus");
	const int N = 5;
	int A[N][N] = {};
	int sum, imin=0,imax=0;
	int maxSum, minSum;
	int i, j;
	srand(time(NULL));
	for (i = 0;i < N;i++) {
		for (j = 0;j < N; j++) {
			A[i][j] = rand() % 10;
			cout << "N [" << i << "][" << j << "]=" << A[i][j] << "\t";
		}
		cout << endl;
	}
	cout << endl;
	cout << "Результаты " << endl;
	for (i = 0; i < N; i++) {
		sum = 0;

		for (j = 0; j < N;j++)
		{
			sum += A[i][j];
		}


		if (i == 0) {
			maxSum = sum;
			minSum = sum;
		}
		else {
			if (sum > maxSum)
			{
				maxSum = sum; imax = i;
			}
			if (sum < minSum)
			{
				minSum = sum; imin = i;
			}
		}

		cout << " Строка " << i << "\t";
		cout << "Сумма: " << sum << endl;
	}
		cout << endl;
		cout << "Max сумма: " << maxSum << " в строке " << imax << endl;
		cout << "Min сумма: " << minSum << " в строке " << imin << endl;
	system("pause");
	return 0;
}
