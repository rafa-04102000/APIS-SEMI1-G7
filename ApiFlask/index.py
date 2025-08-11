from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  

port = 3000

@app.route('/check')
def home():
    return 'Hola desde el SERVER DE FLASK'

@app.route('/info')
def info():
    return jsonify({
        "Instancia": "Maquina 1 - Api 1",
        "Curso": "Seminario De Sistemas 1 A",
        "Grupo": "Grupo 7"
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=port, debug=False)
