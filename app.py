from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/square', methods=['POST'])
def square():
    data = request.get_json()

    number = float(data['number'])
    result = number ** 2

    return jsonify({
        'number': number,
        'square': result
    })

if __name__ == '__main__':
    app.run(debug=True)