#!/bin/bash

# Token JWT válido del contexto
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIyODQxN2UxYi03ZmNjLTQ4NWQtYjNhMy04YWEyMTJlNjQ5YjciLCJlbWFpbCI6ImJyb3dzZXItdGVzdC0xNzc4NjQzNDQyQGV4YW1wbGUuY29tIiwicm9sZSI6IlNUVURFTlQiLCJpYXQiOjE3Nzg2NDM0NDIsImV4cCI6MTc3OTI0ODI0Mn0.4ICkDQYFlGGnDUXKEnX1J0S2KPw5X8QDxAJzp2kxhvY"

echo "📤 Enviando CHASIDE test..."
RESP=$(curl -s -X POST http://localhost:3001/api/chaside/submit \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "answers": [
      {"questionId": 1, "category": "C", "type": "boolean", "value": 1},
      {"questionId": 2, "category": "H", "type": "boolean", "value": 1},
      {"questionId": 3, "category": "A", "type": "boolean", "value": 0},
      {"questionId": 4, "category": "S", "type": "boolean", "value": 1},
      {"questionId": 5, "category": "I", "type": "boolean", "value": 1},
      {"questionId": 6, "category": "D", "type": "boolean", "value": 0},
      {"questionId": 7, "category": "E", "type": "boolean", "value": 1},
      {"questionId": 8, "category": "INTEREST", "type": "scale", "value": 4},
      {"questionId": 9, "category": "LOCATION", "type": "boolean", "value": 1},
      {"questionId": 10, "category": "ACTIVITY", "type": "boolean", "value": 1},
      {"questionId": 11, "category": "ACADEMIC", "type": "scale", "value": 4}
    ]
  }')

echo "✅ Respuesta submit: $RESP\n"
ID=$(echo "$RESP" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{try{const j=JSON.parse(d);process.stdout.write(j.assessmentId||'')}catch{process.stdout.write('')}})")

if [ -z "$ID" ]; then
  echo "❌ No se obtuvo ID de assessment"
  exit 1
fi

echo "📋 ID del assessment: $ID"
sleep 2

echo "\n📥 Obteniendo resultados..."
RES=$(curl -s -H "Authorization: Bearer $TOKEN" http://localhost:3001/api/chaside/$ID/results)

echo "✅ Respuesta resultados:\n$RES" | head -100
