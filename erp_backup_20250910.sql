--
-- PostgreSQL database dump
--

-- Dumped from database version 16.9 (Ubuntu 16.9-1.pgdg22.04+1)
-- Dumped by pg_dump version 16.9 (Ubuntu 16.9-1.pgdg22.04+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: budgets; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.budgets (
    id bigint NOT NULL,
    exercice character varying(20),
    montant_prevu numeric(18,2) DEFAULT 0,
    montant_reel numeric(18,2) DEFAULT 0,
    ecart numeric(18,2) GENERATED ALWAYS AS ((montant_reel - montant_prevu)) STORED,
    departement character varying(100)
);


ALTER TABLE public.budgets OWNER TO postgres;

--
-- Name: budgets_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.budgets_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.budgets_id_seq OWNER TO postgres;

--
-- Name: budgets_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.budgets_id_seq OWNED BY public.budgets.id;


--
-- Name: campagnes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.campagnes (
    id bigint NOT NULL,
    titre character varying(300) NOT NULL,
    type character varying(100),
    budget numeric(18,2) DEFAULT 0,
    date_debut date,
    date_fin date,
    canal character varying(100),
    statut character varying(50) DEFAULT 'planifie'::character varying,
    created_by bigint,
    created_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.campagnes OWNER TO postgres;

--
-- Name: campagnes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.campagnes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.campagnes_id_seq OWNER TO postgres;

--
-- Name: campagnes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.campagnes_id_seq OWNED BY public.campagnes.id;


--
-- Name: comptes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.comptes (
    id bigint NOT NULL,
    numero character varying(50) NOT NULL,
    libelle character varying(255) NOT NULL,
    type_compte character varying(50)
);


ALTER TABLE public.comptes OWNER TO postgres;

--
-- Name: comptes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.comptes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.comptes_id_seq OWNER TO postgres;

--
-- Name: comptes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.comptes_id_seq OWNED BY public.comptes.id;


--
-- Name: declarations_fiscales; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.declarations_fiscales (
    id bigint NOT NULL,
    type_declaration character varying(100),
    periode character varying(50),
    montant numeric(18,2) DEFAULT 0,
    date_declaration timestamp with time zone DEFAULT now(),
    details jsonb
);


ALTER TABLE public.declarations_fiscales OWNER TO postgres;

--
-- Name: declarations_fiscales_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.declarations_fiscales_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.declarations_fiscales_id_seq OWNER TO postgres;

--
-- Name: declarations_fiscales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.declarations_fiscales_id_seq OWNED BY public.declarations_fiscales.id;


--
-- Name: fournisseurs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.fournisseurs (
    id bigint NOT NULL,
    nom character varying(300) NOT NULL,
    contact_email character varying(255),
    telephone character varying(50),
    adresse text,
    created_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.fournisseurs OWNER TO postgres;

--
-- Name: fournisseurs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.fournisseurs_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.fournisseurs_id_seq OWNER TO postgres;

--
-- Name: fournisseurs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.fournisseurs_id_seq OWNED BY public.fournisseurs.id;


--
-- Name: journal_comptable; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.journal_comptable (
    id bigint NOT NULL,
    date_ecrit timestamp with time zone DEFAULT now(),
    libelle text,
    debit numeric(18,2) DEFAULT 0,
    credit numeric(18,2) DEFAULT 0,
    compte_id bigint,
    reference character varying(200)
);


ALTER TABLE public.journal_comptable OWNER TO postgres;

--
-- Name: journal_comptable_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.journal_comptable_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.journal_comptable_id_seq OWNER TO postgres;

--
-- Name: journal_comptable_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.journal_comptable_id_seq OWNED BY public.journal_comptable.id;


--
-- Name: lots; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.lots (
    id bigint NOT NULL,
    produit_id bigint NOT NULL,
    numero_lot character varying(200),
    date_expiration date,
    fournisseur_id bigint,
    quantite numeric(18,4) DEFAULT 0
);


ALTER TABLE public.lots OWNER TO postgres;

--
-- Name: lots_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.lots_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.lots_id_seq OWNER TO postgres;

--
-- Name: lots_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.lots_id_seq OWNED BY public.lots.id;


--
-- Name: mouvements_stock; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.mouvements_stock (
    id bigint NOT NULL,
    produit_id bigint NOT NULL,
    type_mouvement character varying(50) NOT NULL,
    quantite numeric(18,4) NOT NULL,
    date_mouvement timestamp with time zone DEFAULT now(),
    utilisateur_id bigint,
    reference character varying(200)
);


ALTER TABLE public.mouvements_stock OWNER TO postgres;

--
-- Name: mouvements_stock_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.mouvements_stock_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.mouvements_stock_id_seq OWNER TO postgres;

--
-- Name: mouvements_stock_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.mouvements_stock_id_seq OWNED BY public.mouvements_stock.id;


--
-- Name: objectifs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.objectifs (
    id bigint NOT NULL,
    titre character varying(300) NOT NULL,
    description text,
    valeur_cible numeric(18,4),
    valeur_actuelle numeric(18,4) DEFAULT 0,
    departement character varying(100),
    date_debut date,
    date_fin date,
    statut character varying(50) DEFAULT 'nouveau'::character varying,
    created_by bigint,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.objectifs OWNER TO postgres;

--
-- Name: objectifs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.objectifs_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.objectifs_id_seq OWNER TO postgres;

--
-- Name: objectifs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.objectifs_id_seq OWNED BY public.objectifs.id;


--
-- Name: produits; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.produits (
    id bigint NOT NULL,
    code character varying(100) NOT NULL,
    nom character varying(300) NOT NULL,
    description text,
    prix_unitaire numeric(18,2) DEFAULT 0 NOT NULL,
    stock_disponible numeric(18,4) DEFAULT 0,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.produits OWNER TO postgres;

--
-- Name: produits_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.produits_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.produits_id_seq OWNER TO postgres;

--
-- Name: produits_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.produits_id_seq OWNED BY public.produits.id;


--
-- Name: rapports; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.rapports (
    id bigint NOT NULL,
    type character varying(100),
    periode character varying(100),
    contenu jsonb,
    genere_par bigint,
    date_generation timestamp with time zone DEFAULT now()
);


ALTER TABLE public.rapports OWNER TO postgres;

--
-- Name: rapports_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.rapports_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.rapports_id_seq OWNER TO postgres;

--
-- Name: rapports_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.rapports_id_seq OWNED BY public.rapports.id;


--
-- Name: roles; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.roles (
    id integer NOT NULL,
    role_name character varying(50) NOT NULL
);


ALTER TABLE public.roles OWNER TO postgres;

--
-- Name: roles_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.roles_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.roles_id_seq OWNER TO postgres;

--
-- Name: roles_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.roles_id_seq OWNED BY public.roles.id;


--
-- Name: segmentation; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.segmentation (
    id bigint NOT NULL,
    segment_nom character varying(150) NOT NULL,
    criteres text,
    description text,
    created_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.segmentation OWNER TO postgres;

--
-- Name: segmentation_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.segmentation_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.segmentation_id_seq OWNER TO postgres;

--
-- Name: segmentation_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.segmentation_id_seq OWNED BY public.segmentation.id;


--
-- Name: suivi_campagnes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.suivi_campagnes (
    id bigint NOT NULL,
    campagne_id bigint NOT NULL,
    cout numeric(18,2) DEFAULT 0,
    leads integer DEFAULT 0,
    conversions integer DEFAULT 0,
    revenu numeric(18,2) DEFAULT 0,
    roi numeric(12,6) GENERATED ALWAYS AS (
CASE
    WHEN (cout = (0)::numeric) THEN NULL::numeric
    ELSE ((revenu - cout) / cout)
END) STORED,
    date_mesure timestamp with time zone DEFAULT now()
);


ALTER TABLE public.suivi_campagnes OWNER TO postgres;

--
-- Name: suivi_campagnes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.suivi_campagnes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.suivi_campagnes_id_seq OWNER TO postgres;

--
-- Name: suivi_campagnes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.suivi_campagnes_id_seq OWNED BY public.suivi_campagnes.id;


--
-- Name: tresorerie; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tresorerie (
    id bigint NOT NULL,
    date_operation timestamp with time zone DEFAULT now(),
    type_operation character varying(50),
    montant numeric(18,2) NOT NULL,
    moyen_paiement character varying(100),
    reference character varying(200)
);


ALTER TABLE public.tresorerie OWNER TO postgres;

--
-- Name: tresorerie_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tresorerie_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tresorerie_id_seq OWNER TO postgres;

--
-- Name: tresorerie_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tresorerie_id_seq OWNED BY public.tresorerie.id;


--
-- Name: user_roles; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.user_roles (
    user_id integer NOT NULL,
    role_id integer NOT NULL
);


ALTER TABLE public.user_roles OWNER TO postgres;

--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    email character varying(255) NOT NULL,
    password_hash character varying(255) NOT NULL,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: utilisateurs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.utilisateurs (
    id bigint NOT NULL,
    nom character varying(200) NOT NULL,
    email character varying(255) NOT NULL,
    password_hash character varying(255) NOT NULL,
    primary_role_id bigint,
    actif boolean DEFAULT true,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.utilisateurs OWNER TO postgres;

--
-- Name: utilisateurs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.utilisateurs_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.utilisateurs_id_seq OWNER TO postgres;

--
-- Name: utilisateurs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.utilisateurs_id_seq OWNED BY public.utilisateurs.id;


--
-- Name: ventes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ventes (
    id bigint NOT NULL,
    produit_id bigint,
    commercial_id bigint,
    quantite numeric(18,4) DEFAULT 0,
    total numeric(18,2) DEFAULT 0,
    date_vente timestamp with time zone DEFAULT now(),
    region character varying(100)
);


ALTER TABLE public.ventes OWNER TO postgres;

--
-- Name: ventes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.ventes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.ventes_id_seq OWNER TO postgres;

--
-- Name: ventes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.ventes_id_seq OWNED BY public.ventes.id;


--
-- Name: budgets id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budgets ALTER COLUMN id SET DEFAULT nextval('public.budgets_id_seq'::regclass);


--
-- Name: campagnes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.campagnes ALTER COLUMN id SET DEFAULT nextval('public.campagnes_id_seq'::regclass);


--
-- Name: comptes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.comptes ALTER COLUMN id SET DEFAULT nextval('public.comptes_id_seq'::regclass);


--
-- Name: declarations_fiscales id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.declarations_fiscales ALTER COLUMN id SET DEFAULT nextval('public.declarations_fiscales_id_seq'::regclass);


--
-- Name: fournisseurs id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.fournisseurs ALTER COLUMN id SET DEFAULT nextval('public.fournisseurs_id_seq'::regclass);


--
-- Name: journal_comptable id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.journal_comptable ALTER COLUMN id SET DEFAULT nextval('public.journal_comptable_id_seq'::regclass);


--
-- Name: lots id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.lots ALTER COLUMN id SET DEFAULT nextval('public.lots_id_seq'::regclass);


--
-- Name: mouvements_stock id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.mouvements_stock ALTER COLUMN id SET DEFAULT nextval('public.mouvements_stock_id_seq'::regclass);


--
-- Name: objectifs id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.objectifs ALTER COLUMN id SET DEFAULT nextval('public.objectifs_id_seq'::regclass);


--
-- Name: produits id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.produits ALTER COLUMN id SET DEFAULT nextval('public.produits_id_seq'::regclass);


--
-- Name: rapports id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rapports ALTER COLUMN id SET DEFAULT nextval('public.rapports_id_seq'::regclass);


--
-- Name: roles id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.roles ALTER COLUMN id SET DEFAULT nextval('public.roles_id_seq'::regclass);


--
-- Name: segmentation id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.segmentation ALTER COLUMN id SET DEFAULT nextval('public.segmentation_id_seq'::regclass);


--
-- Name: suivi_campagnes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.suivi_campagnes ALTER COLUMN id SET DEFAULT nextval('public.suivi_campagnes_id_seq'::regclass);


--
-- Name: tresorerie id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tresorerie ALTER COLUMN id SET DEFAULT nextval('public.tresorerie_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Name: utilisateurs id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.utilisateurs ALTER COLUMN id SET DEFAULT nextval('public.utilisateurs_id_seq'::regclass);


--
-- Name: ventes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ventes ALTER COLUMN id SET DEFAULT nextval('public.ventes_id_seq'::regclass);


--
-- Data for Name: budgets; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.budgets (id, exercice, montant_prevu, montant_reel, departement) FROM stdin;
\.


--
-- Data for Name: campagnes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.campagnes (id, titre, type, budget, date_debut, date_fin, canal, statut, created_by, created_at) FROM stdin;
\.


--
-- Data for Name: comptes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.comptes (id, numero, libelle, type_compte) FROM stdin;
\.


--
-- Data for Name: declarations_fiscales; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.declarations_fiscales (id, type_declaration, periode, montant, date_declaration, details) FROM stdin;
\.


--
-- Data for Name: fournisseurs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.fournisseurs (id, nom, contact_email, telephone, adresse, created_at) FROM stdin;
\.


--
-- Data for Name: journal_comptable; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.journal_comptable (id, date_ecrit, libelle, debit, credit, compte_id, reference) FROM stdin;
\.


--
-- Data for Name: lots; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.lots (id, produit_id, numero_lot, date_expiration, fournisseur_id, quantite) FROM stdin;
\.


--
-- Data for Name: mouvements_stock; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.mouvements_stock (id, produit_id, type_mouvement, quantite, date_mouvement, utilisateur_id, reference) FROM stdin;
\.


--
-- Data for Name: objectifs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.objectifs (id, titre, description, valeur_cible, valeur_actuelle, departement, date_debut, date_fin, statut, created_by, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: produits; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.produits (id, code, nom, description, prix_unitaire, stock_disponible, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: rapports; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.rapports (id, type, periode, contenu, genere_par, date_generation) FROM stdin;
\.


--
-- Data for Name: roles; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.roles (id, role_name) FROM stdin;
1	gestion
2	marketing
3	secretariat
\.


--
-- Data for Name: segmentation; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.segmentation (id, segment_nom, criteres, description, created_at) FROM stdin;
\.


--
-- Data for Name: suivi_campagnes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.suivi_campagnes (id, campagne_id, cout, leads, conversions, revenu, date_mesure) FROM stdin;
\.


--
-- Data for Name: tresorerie; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tresorerie (id, date_operation, type_operation, montant, moyen_paiement, reference) FROM stdin;
\.


--
-- Data for Name: user_roles; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.user_roles (user_id, role_id) FROM stdin;
1	1
2	2
3	3
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, email, password_hash, created_at) FROM stdin;
1	fix@entreprise.com	$2b$10$aw2I55tpQ7EYkM8GDLau6eWeJf8hchxzQpzSCHRt1EyAdhKiRr/xG	2025-09-10 09:43:16.491635+00
2	marketing@entreprise.com	$2b$10$CRHS/bNbX/Yc4cC.8u/9jO9UoSCexoTtg4eFz8TpE37.O9QbNVXMO	2025-09-10 09:51:50.696464+00
3	secretariat@entreprise.com	$2b$10$MRt.6p3HJ8ecgoiCXYCAY.P8qmrB0McZinjZ8zM9OVKAjELyTXoKW	2025-09-10 09:55:10.709372+00
\.


--
-- Data for Name: utilisateurs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.utilisateurs (id, nom, email, password_hash, primary_role_id, actif, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: ventes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.ventes (id, produit_id, commercial_id, quantite, total, date_vente, region) FROM stdin;
\.


--
-- Name: budgets_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.budgets_id_seq', 1, false);


--
-- Name: campagnes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.campagnes_id_seq', 1, false);


--
-- Name: comptes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.comptes_id_seq', 1, false);


--
-- Name: declarations_fiscales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.declarations_fiscales_id_seq', 1, false);


--
-- Name: fournisseurs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.fournisseurs_id_seq', 1, false);


--
-- Name: journal_comptable_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.journal_comptable_id_seq', 1, false);


--
-- Name: lots_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.lots_id_seq', 1, false);


--
-- Name: mouvements_stock_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.mouvements_stock_id_seq', 1, false);


--
-- Name: objectifs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.objectifs_id_seq', 1, false);


--
-- Name: produits_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.produits_id_seq', 1, false);


--
-- Name: rapports_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.rapports_id_seq', 1, false);


--
-- Name: roles_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.roles_id_seq', 3, true);


--
-- Name: segmentation_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.segmentation_id_seq', 1, false);


--
-- Name: suivi_campagnes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.suivi_campagnes_id_seq', 1, false);


--
-- Name: tresorerie_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tresorerie_id_seq', 1, false);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 3, true);


--
-- Name: utilisateurs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.utilisateurs_id_seq', 1, false);


--
-- Name: ventes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.ventes_id_seq', 1, false);


--
-- Name: budgets budgets_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budgets
    ADD CONSTRAINT budgets_pkey PRIMARY KEY (id);


--
-- Name: campagnes campagnes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.campagnes
    ADD CONSTRAINT campagnes_pkey PRIMARY KEY (id);


--
-- Name: comptes comptes_numero_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.comptes
    ADD CONSTRAINT comptes_numero_key UNIQUE (numero);


--
-- Name: comptes comptes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.comptes
    ADD CONSTRAINT comptes_pkey PRIMARY KEY (id);


--
-- Name: declarations_fiscales declarations_fiscales_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.declarations_fiscales
    ADD CONSTRAINT declarations_fiscales_pkey PRIMARY KEY (id);


--
-- Name: fournisseurs fournisseurs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.fournisseurs
    ADD CONSTRAINT fournisseurs_pkey PRIMARY KEY (id);


--
-- Name: journal_comptable journal_comptable_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.journal_comptable
    ADD CONSTRAINT journal_comptable_pkey PRIMARY KEY (id);


--
-- Name: lots lots_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.lots
    ADD CONSTRAINT lots_pkey PRIMARY KEY (id);


--
-- Name: mouvements_stock mouvements_stock_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.mouvements_stock
    ADD CONSTRAINT mouvements_stock_pkey PRIMARY KEY (id);


--
-- Name: objectifs objectifs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.objectifs
    ADD CONSTRAINT objectifs_pkey PRIMARY KEY (id);


--
-- Name: produits produits_code_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.produits
    ADD CONSTRAINT produits_code_key UNIQUE (code);


--
-- Name: produits produits_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.produits
    ADD CONSTRAINT produits_pkey PRIMARY KEY (id);


--
-- Name: rapports rapports_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rapports
    ADD CONSTRAINT rapports_pkey PRIMARY KEY (id);


--
-- Name: roles roles_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.roles
    ADD CONSTRAINT roles_pkey PRIMARY KEY (id);


--
-- Name: roles roles_role_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.roles
    ADD CONSTRAINT roles_role_name_key UNIQUE (role_name);


--
-- Name: segmentation segmentation_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.segmentation
    ADD CONSTRAINT segmentation_pkey PRIMARY KEY (id);


--
-- Name: suivi_campagnes suivi_campagnes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.suivi_campagnes
    ADD CONSTRAINT suivi_campagnes_pkey PRIMARY KEY (id);


--
-- Name: tresorerie tresorerie_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tresorerie
    ADD CONSTRAINT tresorerie_pkey PRIMARY KEY (id);


--
-- Name: user_roles user_roles_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_roles
    ADD CONSTRAINT user_roles_pkey PRIMARY KEY (user_id, role_id);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: utilisateurs utilisateurs_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.utilisateurs
    ADD CONSTRAINT utilisateurs_email_key UNIQUE (email);


--
-- Name: utilisateurs utilisateurs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.utilisateurs
    ADD CONSTRAINT utilisateurs_pkey PRIMARY KEY (id);


--
-- Name: ventes ventes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ventes
    ADD CONSTRAINT ventes_pkey PRIMARY KEY (id);


--
-- Name: idx_mouvements_produit; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_mouvements_produit ON public.mouvements_stock USING btree (produit_id);


--
-- Name: idx_objectifs_departement; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_objectifs_departement ON public.objectifs USING btree (departement);


--
-- Name: idx_produits_code; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_produits_code ON public.produits USING btree (code);


--
-- Name: idx_utilisateurs_email; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_utilisateurs_email ON public.utilisateurs USING btree (email);


--
-- Name: campagnes campagnes_created_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.campagnes
    ADD CONSTRAINT campagnes_created_by_fkey FOREIGN KEY (created_by) REFERENCES public.utilisateurs(id);


--
-- Name: journal_comptable journal_comptable_compte_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.journal_comptable
    ADD CONSTRAINT journal_comptable_compte_id_fkey FOREIGN KEY (compte_id) REFERENCES public.comptes(id) ON DELETE SET NULL;


--
-- Name: lots lots_fournisseur_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.lots
    ADD CONSTRAINT lots_fournisseur_id_fkey FOREIGN KEY (fournisseur_id) REFERENCES public.fournisseurs(id);


--
-- Name: lots lots_produit_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.lots
    ADD CONSTRAINT lots_produit_id_fkey FOREIGN KEY (produit_id) REFERENCES public.produits(id) ON DELETE CASCADE;


--
-- Name: mouvements_stock mouvements_stock_produit_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.mouvements_stock
    ADD CONSTRAINT mouvements_stock_produit_id_fkey FOREIGN KEY (produit_id) REFERENCES public.produits(id) ON DELETE CASCADE;


--
-- Name: mouvements_stock mouvements_stock_utilisateur_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.mouvements_stock
    ADD CONSTRAINT mouvements_stock_utilisateur_id_fkey FOREIGN KEY (utilisateur_id) REFERENCES public.utilisateurs(id);


--
-- Name: objectifs objectifs_created_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.objectifs
    ADD CONSTRAINT objectifs_created_by_fkey FOREIGN KEY (created_by) REFERENCES public.utilisateurs(id) ON DELETE SET NULL;


--
-- Name: rapports rapports_genere_par_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rapports
    ADD CONSTRAINT rapports_genere_par_fkey FOREIGN KEY (genere_par) REFERENCES public.utilisateurs(id) ON DELETE SET NULL;


--
-- Name: suivi_campagnes suivi_campagnes_campagne_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.suivi_campagnes
    ADD CONSTRAINT suivi_campagnes_campagne_id_fkey FOREIGN KEY (campagne_id) REFERENCES public.campagnes(id) ON DELETE CASCADE;


--
-- Name: user_roles user_roles_role_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_roles
    ADD CONSTRAINT user_roles_role_id_fkey FOREIGN KEY (role_id) REFERENCES public.roles(id) ON DELETE CASCADE;


--
-- Name: user_roles user_roles_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_roles
    ADD CONSTRAINT user_roles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: utilisateurs utilisateurs_primary_role_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.utilisateurs
    ADD CONSTRAINT utilisateurs_primary_role_id_fkey FOREIGN KEY (primary_role_id) REFERENCES public.roles(id) ON DELETE SET NULL;


--
-- Name: ventes ventes_commercial_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ventes
    ADD CONSTRAINT ventes_commercial_id_fkey FOREIGN KEY (commercial_id) REFERENCES public.utilisateurs(id);


--
-- Name: ventes ventes_produit_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ventes
    ADD CONSTRAINT ventes_produit_id_fkey FOREIGN KEY (produit_id) REFERENCES public.produits(id);


--
-- PostgreSQL database dump complete
--

