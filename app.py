from flask import Flask, render_template, request, redirect, url_for
import csv
import os

app = Flask(__name__)

CSV_FILE = 'credentials.csv'

# Ensure the CSV exists
if not os.path.exists(CSV_FILE):
    with open(CSV_FILE, 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['name', 'email', 'password'])

@app.route('/')
def login():
    return render_template('login.html')

@app.route('/register')
def register():
    return render_template('register.html')

@app.route('/submit_register', methods=['POST'])
def submit_register():
    name = request.form['name']
    email = request.form['email']
    password = request.form['password']

    with open(CSV_FILE, 'a', newline='') as f:
        writer = csv.writer(f)
        writer.writerow([name, email, password])

    return redirect(url_for('login'))

@app.route('/submit_login', methods=['POST'])
def submit_login():
    email = request.form['email']
    password = request.form['password']

    with open(CSV_FILE, 'r') as f:
        reader = csv.DictReader(f)
        for row in reader:
            if row['email'] == email and row['password'] == password:
                return f"Welcome {row['name']}!"

    return "Invalid credentials. Try again."

if __name__ == '__main__':
    app.run(debug=True)
