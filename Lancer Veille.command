#!/bin/zsh
# Double-clique sur ce fichier pour ouvrir Veille. Ferme la fenêtre du Terminal pour l'arrêter.
cd "$(dirname "$0")"
(sleep 1 && open "http://localhost:4173") &
python3 serveur.py 4173
