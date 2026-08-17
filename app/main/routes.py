from . import mainBp
from flask import render_template, send_from_directory, current_app, redirect

@mainBp.route('/robots.txt')
def robots():
    return send_from_directory('static', 'robots.txt')

@mainBp.route('/sitemap.xml')
def sitemap():
    return send_from_directory('static', 'sitemap.xml')


@mainBp.route('/')
def home():
    return render_template('index.html')

@mainBp.route('/<page>')
def landingPages(page):
    return render_template(f"{page}.html")