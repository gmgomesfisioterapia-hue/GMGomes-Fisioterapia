import { Interactive } from "remotion";
import { CREME, DOURADO, sans, serifa } from "./fontes";

// Cartão final. O conteúdo fica centralizado dentro da área livre da tela
// (abaixo dos 14 % de cima e acima dos 35 % de baixo).
const CartaoFinalInner = ({
  autorizacao,
  chamada,
  chamadaDourada,
  nota,
  compacto,
}: {
  readonly autorizacao: string;
  readonly chamada: string;
  readonly chamadaDourada: string;
  readonly nota: string;
  readonly compacto: boolean;
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        top: 269,
        bottom: 672,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        color: CREME,
      }}
    >
      {chamada.trim().length > 0 ? (
        <Interactive.Div
          name="Chamada"
          style={{
            fontFamily: serifa,
            fontWeight: 500,
            fontSize: 76,
            lineHeight: 1.05,
            color: "#F0E8DB",
          }}
        >
          {chamada}
        </Interactive.Div>
      ) : null}
      {chamadaDourada.trim().length > 0 ? (
        <Interactive.Div
          name="Chamada dourada"
          style={{
            fontFamily: serifa,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: 70,
            lineHeight: 1.1,
            color: "#E2B868",
            marginBottom: 56,
          }}
        >
          {chamadaDourada}
        </Interactive.Div>
      ) : null}
      <Interactive.Div
        name="Nome"
        style={{
          fontFamily: serifa,
          fontWeight: 500,
          fontSize: 104,
          lineHeight: 1.05,
          color: "#F0E8DB",
        }}
      >
        Gabriel Martins
      </Interactive.Div>
      <Interactive.Div
        name="Profissão"
        style={{
          fontFamily: serifa,
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: 80,
          lineHeight: 1.1,
          color: "#E2B868",
          marginTop: 2,
        }}
      >
        Fisioterapeuta
      </Interactive.Div>
      <Interactive.Div
        name="Registro"
        style={{
          fontFamily: sans,
          fontWeight: 400,
          fontSize: 34,
          letterSpacing: "0.04em",
          color: "rgba(240, 232, 219, 0.85)",
          marginTop: 22,
        }}
      >
        CREFITO-3/277741-F
      </Interactive.Div>
      {compacto ? null : (
        <>
          <Interactive.Div
            name="Traço"
            style={{
              width: 84,
              height: 3,
              borderRadius: 2,
              backgroundColor: DOURADO,
              marginTop: 40,
              marginBottom: 40,
            }}
          />
          <Interactive.Div
            name="Serviço"
            style={{
              fontFamily: sans,
              fontWeight: 400,
              fontSize: 36,
              lineHeight: 1.3,
              color: "#F0E8DB",
            }}
          >
            Reabilitação cardiopulmonar em casa
          </Interactive.Div>
          <Interactive.Div
            name="Região"
            style={{
              fontFamily: sans,
              fontWeight: 400,
              fontSize: 30,
              lineHeight: 1.3,
              color: "rgba(240, 232, 219, 0.85)",
              marginTop: 10,
            }}
          >
            Zona Oeste, Centro, Zona Norte e Lapa · SP
          </Interactive.Div>
          <Interactive.Div
            name="Instagram"
            style={{
              fontFamily: sans,
              fontWeight: 600,
              fontSize: 36,
              color: "#E2B868",
              marginTop: 40,
            }}
          >
            @gabrielfisiorespiratorio
          </Interactive.Div>
        </>
      )}
      {nota.trim().length > 0 ? (
        <Interactive.Div
          name="Nota"
          style={{
            fontFamily: sans,
            fontWeight: 400,
            fontSize: 26,
            lineHeight: 1.35,
            color: "rgba(240, 232, 219, 0.75)",
            marginTop: 36,
          }}
        >
          {nota}
        </Interactive.Div>
      ) : null}
      {autorizacao.trim().length > 0 ? (
        <Interactive.Div
          name="Autorização"
          style={{
            fontFamily: sans,
            fontWeight: 400,
            fontSize: 24,
            lineHeight: 1.35,
            color: "rgba(240, 232, 219, 0.6)",
            marginTop: nota.trim().length > 0 ? 10 : 36,
          }}
        >
          {autorizacao}
        </Interactive.Div>
      ) : null}
    </div>
  );
};

export const CartaoFinal = Interactive.create({
  Component: CartaoFinalInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    autorizacao: {
      type: "string",
      default: "",
      description: "Linha de autorização (vazia some)",
    },
    chamada: {
      type: "string",
      default: "",
      description: "Chamada (vazia some)",
    },
    chamadaDourada: {
      type: "string",
      default: "",
      description: "Chamada em dourado (vazia some)",
    },
    nota: {
      type: "string",
      default: "",
      description: "Nota pequena (vazia some)",
    },
    compacto: {
      type: "boolean",
      default: false,
      description: "Só nome, profissão e registro",
    },
  },
});
