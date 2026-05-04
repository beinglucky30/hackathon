import random

def predict_peak():
    hours = list(range(24))
    demand = [random.randint(10, 100) for _ in hours]
    return hours[demand.index(max(demand))]

if __name__ == "__main__":
    print("Peak Hour:", predict_peak())
