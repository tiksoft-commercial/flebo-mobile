import { CanLoadPart, HasPart, ResponseStatus } from "../common.types"
import { DocumentApi, DocumentType } from "../entities/documents.types"

//Получить все документы
export type AllDocumentsGetReq = {
    document_type: DocumentType
}  & HasPart
export type AllDocumentsGetRes = {
    docx: {
        "Документы": DocumentApi[]
        "Исследования": DocumentApi[]
        "Осмотры": DocumentApi[]
    }
} & ResponseStatus & CanLoadPart