"""Blessing Sekeramavi's portfolio, served on Streamlit Community Cloud.

The whole site (including the walking 3D avatar) lives in portfolio.html.
This app just shows it full screen.
"""
from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(
    page_title="Blessing Sekeramavi · Data Scientist",
    page_icon=str(Path(__file__).parent / "sk_icon.png"),
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Remove Streamlit's own padding, header and footer so the portfolio fills the screen.
st.markdown(
    """
    <style>
      header, footer, #MainMenu, [data-testid="stToolbar"], [data-testid="stDecoration"],
      [data-testid="stStatusWidget"] {display: none !important;}
      .block-container, [data-testid="stMainBlockContainer"] {padding: 0 !important; max-width: 100% !important;}
      [data-testid="stAppViewContainer"], .stApp {background: #000;}
      [data-testid="stVerticalBlock"] {gap: 0 !important;}
      iframe {height: 100vh !important; width: 100% !important; border: 0; display: block;}
    </style>
    """,
    unsafe_allow_html=True,
)

html = (Path(__file__).parent / "portfolio.html").read_text(encoding="utf-8")
components.html(html, height=900, scrolling=True)
