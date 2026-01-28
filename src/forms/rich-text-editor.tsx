import {convertFromHTML, convertToRaw, Editor, EditorState, RichUtils, ContentState} from "draft-js"
import { useState } from "react"
import 'draft-js/dist/Draft.css'

const draftNamesToHtmlNames = new Map<string, string>(
    [
        ['ordered-list-item', 'li'],
        ['unordered-list-item', 'li'],
        ['code-block', 'code'],
        ['header-one', 'h1'],
        ['header-two', 'h2'],
        ['header-three', 'h3'],
        ['unstyled', 'p']
    ]
)

function draftToHtml(editorState: EditorState) {
    const rawData = convertToRaw(editorState.getCurrentContent())
    const dataLines = rawData.blocks.map((item, index, array) => (
        (item.type.endsWith("list-item") && (index === 0 || array[index - 1].type !== item.type) ? `<${item.type.charAt(0)}l>` : "")
        + `<${draftNamesToHtmlNames.get(item.type)}>${item.text}</${draftNamesToHtmlNames.get(item.type)}>`
        + (item.type.endsWith("list-item") && (index === array.length - 1 || array[index + 1].type !== item.type) ? `</${item.type.charAt(0)}l>` : "")
    ))
    const html = dataLines.join("")
    return html
}

function StyleButton(props: {
        buttonStyle: string; 
        isButtonActive: (buttonStyle: string) => string; 
        handleStyleClick: (style: string) => void;
    }) {
    return (
        <button 
            type="button"
            className={props.isButtonActive(props.buttonStyle)}
            onMouseDown={e => e.preventDefault()}
            onClick={() => props.handleStyleClick(props.buttonStyle)}
        >
            {props.buttonStyle}
        </button>
    )
}

function BlockButton(props: {
        blockType: string; 
        isButtonActive: (blockType: string) => string; 
        handleBlockClick: (style: string) => void;
    }) {
    return (
        <button 
            type="button"
            className={props.isButtonActive(props.blockType)}
            onMouseDown={e => e.preventDefault()}
            onClick={() => props.handleBlockClick(props.blockType)}
        >
            {props.blockType}
        </button>
    )
}

export default function RichTextEditor(props: {
        setContentState: (content: string) => void;
        contentState: string
    }) {
    const {contentBlocks, entityMap} = convertFromHTML(props.contentState)
    const [editorState, setEditorState] = useState(() => EditorState.createWithContent(ContentState.createFromBlockArray(contentBlocks, entityMap)))

    function isStyleButtonActive(buttonStyle: string) {
        return editorState.getCurrentInlineStyle().has(buttonStyle) ? 'active' : 'inactive'
    }

    function handleStyleClick(style: string) {
        setEditorState(RichUtils.toggleInlineStyle(editorState, style))
    }

    function isBlockButtonActive(blockType: string) {
        return RichUtils.getCurrentBlockType(editorState) === blockType ? 'active' : 'inactive'
    }

    function handleBlockClick(block: string) {
        setEditorState(RichUtils.toggleBlockType(editorState, block))
    }

    const styleButtons = [
        'BOLD',
        'ITALIC',
        'UNDERLINE'
    ]

    const blockButtons = [
        'ordered-list-item',
        'unordered-list-item',
        'code-block',
        'header-one',
        'header-two',
        'header-three'
    ]

    return (
        <div className="rich-text-editor">
            <div className="wysiwyg-buttons">
                <div className="style-buttons">
                    {styleButtons.map((item, index) => (
                        <StyleButton key={index} buttonStyle={item} handleStyleClick={handleStyleClick} isButtonActive={isStyleButtonActive} />
                    ))}
                </div>
                <div className="block-buttons">
                    {blockButtons.map((item, index) => (
                        <BlockButton key={index} blockType={item} handleBlockClick={handleBlockClick} isButtonActive={isBlockButtonActive} />
                    ))}
                </div>
            </div>
            <Editor 
                editorState={editorState} 
                onChange={(value) => {
                    setEditorState(value)
                    props.setContentState(draftToHtml(value))
                }}
            />
        </div>
    )
}